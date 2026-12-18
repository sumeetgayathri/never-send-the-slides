// Write presenter notes from the zen.js Keynote sidecar into a Keynote document.
// Usage: osascript -l JavaScript notes.js "<Document.key>" <deck.keynote.json>
function run(argv) {
  if (argv.length < 2) throw new Error('usage: notes.js "<Document.key>" <deck.keynote.json>');
  const [DOC, side] = argv;
  const meta = JSON.parse($.NSString.stringWithContentsOfFileEncodingError(side, $.NSUTF8StringEncoding, null).js);
  const d = Application("Keynote").documents.byName(DOC);
  const n = d.slides.length;
  if (n !== meta.notes.length) throw new Error(`${DOC} has ${n} slides but the sidecar has notes for ${meta.notes.length}; re-import the current pptx`);
  meta.notes.forEach((t, i) => { d.slides[i].presenterNotes = t; });
  d.save();
  return `notes written to ${n} slides of ${DOC}`;
}
