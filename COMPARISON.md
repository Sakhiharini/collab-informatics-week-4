# Week 4: XML vs JSON comparison

Team members: Oak Soe Thaw, Chan Nyein Thu, Aung Bhone Naing

Open `patients.xml` (Week 3 format) and `patients.json` (this week) side by side. Both files describe the same two fictional patients.

## 1. Identifiers and status

How does each format store a patient's `id` and `status`?

- XML stores `id` and `status` as attributes on each `<patient>` element.
- JSON stores `id` and `status` as string properties on each patient object.

## 2. Lists

How does each format store Amina Noor's list of allergies?

- XML nests one `<allergy>` element per value inside `<allergies>`.
- JSON stores `allergies` as an array of strings, `["penicillin", "latex"]`.

## 3. Size

The **XML vs JSON size** panel measures the files with JavaScript’s `text.length`.

- patients.xml: 887 characters
- patients.json: 923 characters
- patients.json minified: 570 characters

Why is the indented JSON file larger than the minified version, and which one would a web API usually send?

Indented JSON adds spaces and line breaks for readability. A web API usually sends compact JSON to reduce the response size.

## 4. Special characters

In Week 3 you had to write `&amp;` for the ampersand in "Sepsis & dehydration". What does JSON need for the same text? Which characters must be escaped inside a JSON string?

JSON can write the ampersand directly as `&`. Inside a JSON string, double quotes, backslashes, and control characters U+0000 through U+001F must be escaped.

## 5. Each student explains one nested value

Write the full path from the top of `patients.json` to one nested value, and the value it returns. Example: `clinic.patients[0].contact.phone` returns `"555-0142"`. Each student picks a different value.

Suggested examples for each student to review.

| Student | Path | Value |
| --- | --- | --- |
| Oak Soe Thaw | `clinic.patients[0].contact.preferredLanguage` | `"Thai"` |
| Aung Bhone Naing | `clinic.patients[1].observations[0].value` | `118` |
| Chan Nyein Thu | `clinic.patients[0].allergies[1]` | `"latex"` |

## 6. Which format would you choose?

In one or two sentences: when would your team pick JSON, and when would you still pick XML?

We would choose JSON for a browser API that exchanges patient records. We would choose XML for a system that requires an XML schema or already exchanges XML documents.
