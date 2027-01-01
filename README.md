![Novice promotion interview](public/og.png)

# Novice promotion interview

A tool for RSP mentors running Novice promotion interviews: a checklist, a random set of questions with the answers in front of you, and marking as you go.

**[rsp-novice-promo.jsun.lol](https://rsp-novice-promo.jsun.lol)**

## Run an interview

1. Enter the student's name and go through the checklist.
2. Open the Interview tab. Don't like a question? Change it, or get a whole new set. New sets are always equally hard, and **Balance** evens one out again after you change questions, using only ones you haven't marked.
3. Read out the yellow text, and choose how they did on each part:
   - **Cross:** missed it
   - **Half bulb:** got some of it, with a hint
   - **Half circle:** got some of it
   - **Light bulb:** got it with a hint
   - **Tick:** got it

   **Clear** starts that question again. In the bar at the top, a question turns white once you start it, and its line fills up as you mark each part.
4. Give each question your own mark out of 10. The yellow dot on the slider is only a suggestion. The overall mark is the average of the marks you give.
5. Export the JSON, then reset for the next student.

Sharing your screen? Hide the answers first.

Everything stays in your browser, so export before you reset or switch computers. **Import JSON** opens an exported interview again, replacing the one on screen.

## Run it on your computer

Install [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io), then:

```sh
pnpm install
pnpm dev
```
