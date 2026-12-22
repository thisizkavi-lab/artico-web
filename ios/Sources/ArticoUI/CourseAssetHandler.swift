#if os(iOS)
import Foundation
import UniformTypeIdentifiers
import WebKit
import ArticoCore

@MainActor
final class CourseAssetHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "artico-course"
    let root: URL
    let resolvedRootPrefix: String
    let host: String
    private var requests: [ObjectIdentifier: Task<Void, Never>] = [:]

    init(root: URL, host: String) {
        self.root = root
        self.resolvedRootPrefix = root.resolvingSymlinksInPath().path + "/"
        self.host = host
    }

    func webView(_ webView: WKWebView, start request: any WKURLSchemeTask) {
        let key = ObjectIdentifier(request as AnyObject)
        let incoming = request.request
        let root = root
        let resolvedRootPrefix = resolvedRootPrefix
        let host = host
        requests[key] = Task { [weak self] in
            let content = await Task.detached(priority: .userInitiated) {
                CourseAsset.read(incoming, in: root, resolvedRootPrefix: resolvedRootPrefix, host: host)
            }.value
            guard !Task.isCancelled, self?.requests[key] != nil else { return }
            guard let url = incoming.url, let response = HTTPURLResponse(
                url: url, statusCode: content.status, httpVersion: "HTTP/1.1", headerFields: content.headers
            ) else {
                self?.requests.removeValue(forKey: key)
                request.didFailWithError(URLError(.badServerResponse))
                return
            }
            request.didReceive(response)
            guard self?.requests[key] != nil else { return }
            if !content.data.isEmpty { request.didReceive(content.data) }
            guard self?.requests.removeValue(forKey: key) != nil else { return }
            request.didFinish()
        }
    }

    func webView(_ webView: WKWebView, stop request: any WKURLSchemeTask) {
        requests.removeValue(forKey: ObjectIdentifier(request as AnyObject))?.cancel()
    }

    nonisolated static func resolveFileURL(_ url: URL, in root: URL, host: String) -> URL? {
        guard url.scheme == scheme, url.host == host else { return nil }
        let parts = url.pathComponents.filter { $0 != "/" }
        guard !parts.contains(".."), !parts.contains(".") else { return nil }
        let path = parts.isEmpty ? "index.html" : parts.joined(separator: "/")
        return CourseAsset.asset(path, in: root, resolvedRootPrefix: root.resolvingSymlinksInPath().path + "/")
    }
}

private struct CourseAsset: Sendable {
    let data: Data
    let status: Int
    let headers: [String: String]

    static func read(_ request: URLRequest, in root: URL, resolvedRootPrefix: String, host: String) -> Self {
        guard let url = request.url,
              url.scheme == "artico-course", url.host == host,
              ["GET", "HEAD"].contains(request.httpMethod ?? "GET") else { return missing }
        let parts = url.pathComponents.filter { $0 != "/" }
        guard !parts.contains(".."), !parts.contains(".") else { return missing }
        let path = parts.isEmpty ? "index.html" : parts.joined(separator: "/")
        guard let file = asset(path, in: root, resolvedRootPrefix: resolvedRootPrefix),
              let size = try? file.resourceValues(forKeys: [.fileSizeKey]).fileSize else { return missing }
        let type = mime(file.pathExtension.lowercased())
        var headers = [
            "Content-Type": type,
            "Content-Length": String(size),
            "Accept-Ranges": "bytes",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Expose-Headers": "Content-Length, Content-Range, Accept-Ranges",
        ]
        if path.hasPrefix("assets/") || path.hasPrefix("fonts/") || path.hasPrefix("ink-stage/") || path.hasPrefix("audio/") {
            headers["Cache-Control"] = "public, max-age=31536000, immutable"
        }
        if let rangeHeader = request.value(forHTTPHeaderField: "Range") {
            guard let range = byteRange(rangeHeader, size: size) else {
                headers["Content-Range"] = "bytes */\(size)"
                headers["Content-Length"] = "0"
                return Self(data: Data(), status: 416, headers: headers)
            }
            headers["Content-Range"] = "bytes \(range.lowerBound)-\(range.upperBound)/\(size)"
            headers["Content-Length"] = String(range.count)
            do {
                let data = try request.httpMethod == "HEAD" ? Data() : read(file, range: range)
                return Self(data: data, status: 206, headers: headers)
            } catch {
                return missing
            }
        }
        guard let data = try? (request.httpMethod == "HEAD" ? Data() : Data(contentsOf: file, options: .mappedIfSafe)) else {
            return missing
        }
        return Self(data: data, status: 200, headers: headers)
    }

    private static var missing: Self {
        Self(data: Data(), status: 404, headers: [
            "Content-Length": "0", "Access-Control-Allow-Origin": "*",
        ])
    }

    static func asset(_ path: String, in root: URL, resolvedRootPrefix: String) -> URL? {
        let recordings = "audio/artico-course/v1/clips/"
        let twisters = "audio/tongue-twisters/ga-v01/"
        if path.hasPrefix(recordings) {
            return CourseResources.audio("course/clips/" + path.dropFirst(recordings.count))
        }
        if path.hasPrefix(twisters) {
            return CourseResources.audio("twisters/" + path.dropFirst(twisters.count))
        }
        if path.hasPrefix("audio/ipa-one-voice/"),
           let ipa = CourseResources.audio("ipa/" + path.dropFirst("audio/ipa-one-voice/".count)) {
            return ipa
        }
        let file = root.appendingPathComponent(path).resolvingSymlinksInPath()
        guard file.path.hasPrefix(resolvedRootPrefix),
              (try? file.resourceValues(forKeys: [.isRegularFileKey]).isRegularFile) == true else { return nil }
        return file
    }

    private static func mime(_ ext: String) -> String {
        switch ext {
        case "js", "mjs": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "html": return "text/html; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "svg": return "image/svg+xml"
        case "webp": return "image/webp"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "pdf": return "application/pdf"
        case "zip": return "application/zip"
        case "glb": return "model/gltf-binary"
        case "mp3": return "audio/mpeg"
        case "mp4": return "video/mp4"
        case "m4a": return "audio/mp4"
        case "wav": return "audio/wav"
        case "vtt": return "text/vtt; charset=utf-8"
        case "woff2": return "font/woff2"
        default: return UTType(filenameExtension: ext)?.preferredMIMEType ?? "application/octet-stream"
        }
    }

    private static func byteRange(_ header: String, size: Int) -> ClosedRange<Int>? {
        guard size > 0, header.hasPrefix("bytes=") else { return nil }
        let parts = header.dropFirst(6).split(separator: "-", omittingEmptySubsequences: false)
        guard parts.count == 2 else { return nil }
        if parts[0].isEmpty, let count = Int(parts[1]), count > 0 { return max(0, size - count)...(size - 1) }
        guard let start = Int(parts[0]), start >= 0, start < size else { return nil }
        let end = parts[1].isEmpty ? size - 1 : Int(parts[1])
        guard let end, end >= start else { return nil }
        return start...min(end, size - 1)
    }

    private static func read(_ file: URL, range: ClosedRange<Int>) throws -> Data {
        let handle = try FileHandle(forReadingFrom: file)
        defer { try? handle.close() }
        try handle.seek(toOffset: UInt64(range.lowerBound))
        return try handle.read(upToCount: range.count) ?? Data()
    }
}
#endif
