# Vaani Saathi (वाणी साथी)
 
A voice-first guide that turns a spoken or typed question into a scholarship application checklist, in English and Hindi.
 
> **Demo only.** All scholarships in this project are made-up samples. Do not use them to apply for anything.
 
## Features
 
- Ask by voice or by typing
- English and Hindi
- Checklist with tick boxes
- Read-aloud of the checklist
- No API keys, backend or build step
 
## Files
 
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Styling |
| `app.js` | Matching, voice input and read-aloud |
| `data.js` | Scholarship data |
## How matching works
 
The app counts how many of each scholarship's keywords appear in the question and shows the one with the most matches. If there is a tie, it shows the first and asks for more detail. It does not check eligibility such as income, marks or category.
 
## Browser support and privacy
 
- Voice input depends on the browser. Typing works where voice input does not.
- Read-aloud voices depend on the device, and a Hindi voice may not be installed.
- Some browsers send audio to a remote service for speech recognition. Do not speak Aadhaar numbers or bank details.
- The app's own code does not store or send your questions.
 
## Testing status
 
Keyword matching was tested with sample English and Hindi questions. The microphone, read-aloud and layout have not yet been tested in a real browser.
