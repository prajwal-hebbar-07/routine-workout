import AppKit
import Foundation
import PDFKit

guard CommandLine.arguments.count == 4,
      let pageNumber = Int(CommandLine.arguments[2]),
      let document = PDFDocument(
          url: URL(fileURLWithPath: CommandLine.arguments[1])
      ),
      pageNumber > 0,
      pageNumber <= document.pageCount,
      let page = document.page(at: pageNumber - 1)
else {
    FileHandle.standardError.write(
        Data("Usage: swift scripts/render-pdf-page.swift <pdf> <page> <output.png>\n".utf8)
    )
    exit(64)
}

let bounds = page.bounds(for: .mediaBox)
let scale: CGFloat = 4
let width = Int(bounds.width * scale)
let height = Int(bounds.height * scale)

guard let context = CGContext(
    data: nil,
    width: width,
    height: height,
    bitsPerComponent: 8,
    bytesPerRow: 0,
    space: CGColorSpaceCreateDeviceRGB(),
    bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
) else { exit(1) }

context.setFillColor(NSColor.white.cgColor)
context.fill(CGRect(x: 0, y: 0, width: width, height: height))
context.scaleBy(x: scale, y: scale)
page.draw(with: .mediaBox, to: context)

guard let image = context.makeImage() else { exit(1) }
let representation = NSBitmapImageRep(cgImage: image)

guard let data = representation.representation(using: .png, properties: [:]) else {
    exit(1)
}

try data.write(to: URL(fileURLWithPath: CommandLine.arguments[3]))
