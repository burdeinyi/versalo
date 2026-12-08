import AppKit

let width = 1200, height = 630
let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: width, pixelsHigh: height, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
let green = NSColor(srgbRed: 19/255, green: 60/255, blue: 50/255, alpha: 1)
let lime = NSColor(srgbRed: 213/255, green: 238/255, blue: 137/255, alpha: 1)
green.setFill()
NSRect(x: 0, y: 0, width: width, height: height).fill()
func text(_ value: String, _ x: CGFloat, _ y: CGFloat, _ size: CGFloat, _ color: NSColor, serif: Bool = false) {
    let font = serif ? NSFont(name: "Georgia-Italic", size: size)! : NSFont.systemFont(ofSize: size, weight: .semibold)
    (value as NSString).draw(at: NSPoint(x: x, y: y), withAttributes: [.font: font, .foregroundColor: color])
}
text("versalo.", 75, 512, 46, lime)
text("FOR SHOPIFY STORES", 78, 450, 18, .white)
text("Sell in 30 languages", 70, 295, 85, .white)
text("by Friday", 70, 187, 94, lime, serif: true)
text("One click. A bigger world.", 78, 91, 28, .white)
text("Starter · $19/month", 825, 94, 24, lime)
NSGraphicsContext.restoreGraphicsState()
try bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
