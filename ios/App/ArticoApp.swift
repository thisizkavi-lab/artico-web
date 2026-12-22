import SwiftUI
import UIKit
import ArticoUI

final class ArticoAppDelegate: NSObject, UIApplicationDelegate {
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
    ) -> Bool {
        CourseShortcutRouter.shared.install()
        if let item = launchOptions?[.shortcutItem] as? UIApplicationShortcutItem,
           let route = item.userInfo?["route"] as? String {
            CourseShortcutRouter.shared.enqueue(route: route)
        }
        return true
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        if let item = options.shortcutItem,
           let route = item.userInfo?["route"] as? String {
            CourseShortcutRouter.shared.enqueue(route: route)
        }
        let config = UISceneConfiguration(name: nil, sessionRole: connectingSceneSession.role)
        config.delegateClass = ArticoSceneDelegate.self
        return config
    }
}

final class ArticoSceneDelegate: NSObject, UIWindowSceneDelegate {
    func windowScene(
        _ windowScene: UIWindowScene,
        performActionFor shortcutItem: UIApplicationShortcutItem,
        completionHandler: @escaping (Bool) -> Void
    ) {
        if let route = shortcutItem.userInfo?["route"] as? String {
            CourseShortcutRouter.shared.enqueue(route: route)
            completionHandler(true)
        } else {
            completionHandler(false)
        }
    }
}

@main
struct ArticoApp: App {
    @UIApplicationDelegateAdaptor(ArticoAppDelegate.self) private var appDelegate

    var body: some Scene {
        WindowGroup { ArticoCourseHost() }
    }
}
