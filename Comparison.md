# Week 4: XML vs JSON comparison

Team members: ______________________ , ______________________ , ______________________

Open `patients.xml` (Week 3 format) and `patients.json` (this week) side by side. Both files describe the same two fictional patients. Replace each `___` with your answer, then commit with the message `Complete XML vs JSON comparison`.

## 1. Identifiers and status

How does each format store a patient's `id` and `status`?

- XML: _Stored as attributes inside the patient opening tag_
- JSON: _Stored as key-value pairs inside the patient object_

## 2. Lists

How does each format store Amina Noor's list of allergies?

- XML: _Allergies are represented using repeated child elements_
- JSON: _Allergies are represented using array_

## 3. Size

Copy the numbers from the **XML vs JSON size** panel on your live site.

- patients.xml: _911_ characters
- patients.json: _495_ characters
- patients.json minified: _308_ characters

Why is the indented JSON file larger than the minified version, and which one would a web API usually send?

_intented JSON file is larger as it includes extra spaces and line breaks to make it easier to read.A web API usually sends the minified version because it donesnt need extra spacing and smaller file size to make data trandfer faster_

## 4. Special characters

In Week 3 you had to write `&amp;` for the ampersand in "Sepsis & dehydration". What does JSON need for the same text? Which characters must be escaped inside a JSON string?

_JSON does not required special formatting for "&"_

## 5. Each student explains one nested value

Write the full path from the top of `patients.json` to one nested value, and the value it returns. Example: `clinic.patients[0].contact.phone` returns `"555-0142"`. Each student picks a different value.

| Student | Path | Value |
| -Mike- | -clinic.patients[0].contact.preferredLanguage- | -Thai- |
| _Aran_ | _clinic.patients[0].observations[1].unit_ | _°C_ |
| ___ | ___ | ___ |
| ___ | ___ | ___ |

## 6. Which format would you choose?

In one or two sentences: when would your team pick JSON, and when would you still pick XML?

_We would choose JSON for web applications because it is easy to read and lightweight, and XML for applications that require structured document formats_
