import SwiftUI

struct LessonWidget: View {
    let kind: String

    var body: some View {
        switch kind {
        case "alphabet": AlphabetBoard()
        case "twisters": TwisterCollection()
        case "ipa": SoundGuide()
        case "handwriting": LetterTracing()
        default: EmptyView()
        }
    }
}
