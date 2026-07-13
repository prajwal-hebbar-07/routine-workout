import AppKit
import Foundation
import PDFKit
import Vision

guard CommandLine.arguments.count > 1 else {
    FileHandle.standardError.write(Data("Usage: swift scripts/ocr-pdf.swift <pdf> [...]\n".utf8))
    exit(64)
}

for path in CommandLine.arguments.dropFirst() {
    guard let document = PDFDocument(url: URL(fileURLWithPath: path)) else {
        FileHandle.standardError.write(Data("Could not open: \(path)\n".utf8))
        continue
    }

    print("\n===== \(path) =====")

    for index in 0..<document.pageCount {
        guard let page = document.page(at: index) else { continue }

        let bounds = page.bounds(for: .mediaBox)
        let targetWidth: CGFloat = 2_200
        let size = CGSize(
            width: targetWidth,
            height: targetWidth * bounds.height / bounds.width
        )
        let image = page.thumbnail(of: size, for: .mediaBox)
        var imageRect = CGRect(origin: .zero, size: image.size)

        guard let cgImage = image.cgImage(
            forProposedRect: &imageRect,
            context: nil,
            hints: nil
        ) else { continue }

        let request = VNRecognizeTextRequest()
        request.recognitionLevel = .accurate
        request.usesLanguageCorrection = true
        request.recognitionLanguages = ["en-US"]

        do {
            try VNImageRequestHandler(cgImage: cgImage).perform([request])
        } catch {
            FileHandle.standardError.write(
                Data("OCR failed for page \(index + 1) of \(path): \(error)\n".utf8)
            )
            continue
        }

        print("\n--- PAGE \(index + 1) ---")
        for observation in request.results ?? [] {
            if let text = observation.topCandidates(1).first?.string {
                print(text)
            }
        }
    }
}
