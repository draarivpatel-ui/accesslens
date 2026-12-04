export const presets = Object.freeze([
  {id: 'biology', label: 'AP Biology lab', mode: 'text', source: `AP Biology | Membrane transport lab

The objective of this investigation is to ascertain whether osmosis changes the mass of a model cell when it is placed in two liquids with different concentrations. The model cell is a sealed bag made from a semipermeable membrane.

Before starting, check that each bag is sealed securely and that you have written its starting mass in the data table; then label each cup with the liquid it contains and keep the cups in the same place throughout the observation.

An aliquot of each liquid was measured into its labeled cup. Place one bag in each cup. Wait 20 minutes. Remove the bags, pat them dry, and measure their final mass.

Calculate the change in mass for each bag. Compare the two changes. Write one claim about water movement and use your measurements to support it.

Do not infer that the model demonstrates ATP use. This lab observes a change in mass; it does not measure energy use. Use the same measurement method for both bags.`},
  {id: 'aid', label: 'Scholarship notice', mode: 'text', source: `Sample school scholarship bulletin

This is a fictional notice for reading practice. It does not describe an actual award or application deadline.

The application process will commence on October 1. The prerequisite for the sample award is enrollment in grade 12. A transcript was requested so that reviewers can confirm the GPA that is written on the form.

Complete the school interest form by October 15. Bring a copy of your transcript to the counseling office. Do not send financial records by email.

The FAFSA is a separate form. The SAI appears on the summary after the form is processed. Ask your counselor which information is needed for this sample exercise.

Keep a copy of the application and subsequently check the status page. Submissions are reviewed after the window closes.`},
  {id: 'club', label: 'Club page HTML', mode: 'html', source: `<!doctype html>
<html>
<head><meta charset="utf-8"></head>
<body>
<h1>Design club build night</h1>
<h3>What to bring</h3>
<p style="color: #888; background: #fff; font-size: 10px">Bring a notebook and a charged laptop. No software is required.</p>
<img src="layout-example.png">
<p>THE MEETING IS OPEN TO ALL STUDENTS THIS MONTH.</p>
<h5>Sign up</h5>
<p>RSVP by Friday so the team can set out enough supplies.</p>
<p><a href="/club-signup">Click here</a> for the signup page.</p>
<form><input type="text" placeholder="First name"><button></button></form>
<h6></h6>
<iframe src="/club-map"></iframe>
</body>
</html>`},
  {id: 'reference', label: 'Clear reference', mode: 'text', source: `Library book returns

Return your book to the library by Friday.
Put the book in the return box by the door.
Ask the librarian if you need more time.

If you lost a book, tell the library staff. They can help you find out what to do next.`}
]);

/* The example checked when the page opens without a #lens= bookmark. It is
   the one shipped example with findings, so the first screen shows a real
   result. The list above keeps its order: tests and the evaluation read
   presets[0] as a plain-text document. */
export const DEFAULT_PRESET_ID = 'club';

/* Chip label that carries the finding count, such as "Club page HTML, 13 findings".
   A count that is not a whole number of 0 or more is a bug, so it throws
   rather than printing a count the check never produced. */
export function exampleLabel(preset, findingCount) {
  if (!Number.isInteger(findingCount) || findingCount < 0) {
    throw new RangeError('findingCount must be a whole number of 0 or more');
  }
  return `${preset.label}, ${findingCount} finding${findingCount === 1 ? '' : 's'}`;
}
