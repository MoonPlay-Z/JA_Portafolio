import type { BlogPost } from "./blog";

export type BlogPostCopy = Pick<BlogPost, "title" | "excerpt" | "tags" | "sections">;

export const enPostCopies: Record<string, BlogPostCopy> = {
  "pos-sin-internet": {
    title: "How I Made a POS Work Without Internet — and Never Lose a Sale",
    excerpt:
      "Collecting payment at a Venezuelan store means collecting even when the service goes down. Here's how I solved offline sales, syncing, and charging in two currencies.",
    tags: ["offline-first", "PostgreSQL", "Node"],
    sections: [
      {
        heading: "The real problem",
        paragraphs: [
          "A point-of-sale system that depends on the internet stops working precisely when there's a line at the counter. At GestorPOS, a sale has to be recorded even when the server is unreachable — and the price is displayed in dollars while payment is collected in bolívares.",
        ],
      },
      {
        heading: "The sale is written on the device",
        paragraphs: [
          "The cart is stored on the seller's device. When the sale is confirmed, the operation is queued with an identifier generated on the client, so that when it's uploaded it doesn't collide with another sale recorded at a different counter.",
          "If there's no connection, the queue simply grows. If there is, pending operations are sent in order and the server responds with the final status of each one.",
        ],
      },
      {
        heading: "Syncing without duplicating",
        paragraphs: [
          "Every operation carries its own identifier, so resending an already-recorded sale doesn't create a second one: the server recognizes it and returns the previous result. That makes retries safe — which is exactly the part that breaks most often when something is synced by hand.",
          "The queue is processed incrementally: a failed operation doesn't block the ones that follow; it's flagged and retried separately.",
        ],
      },
      {
        heading: "Dollars and bolívares on the same receipt",
        paragraphs: [
          "The base price is stored in dollars, and the conversion to bolívares is applied using the exchange rate at the moment of the sale. Storing the rate used alongside the sale prevents a receipt from changing value when the rate changes the next day.",
        ],
      },
      {
        heading: "Atomic transactions",
        paragraphs: [
          "A sale deducts inventory, records the payment, and leaves the cash register entry. If any of that fails, the sale isn't left half-done: PostgreSQL rolls back the transaction and inventory returns to its previous state.",
          "That part isn't cosmetic: inventory being deducted without a payment, or a payment without an inventory deduction, is a system that starts producing numbers nobody believes.",
        ],
      },
    ],
  },
  "escaner-android-ml-kit": {
    title: "Barcode Scanning on Android with Capacitor and ML Kit",
    excerpt:
      "The phone camera is the cheapest barcode reader there is. Here's how I connected it to a web app without rewriting the app natively.",
    tags: ["Android", "Capacitor", "Java"],
    sections: [
      {
        heading: "A web app, two platforms",
        paragraphs: [
          "GestorPOS was already a desktop app. Bringing it to the phone with Capacitor meant reusing the same interface and adding only what the web can't do: accessing the camera and installing files.",
        ],
      },
      {
        heading: "The scanner",
        paragraphs: [
          "To read codes I used Google's ML Kit, which runs on the device and doesn't need to upload the image to a server. The bridge between the web part and the camera is written in Java: the web app requests a scan and the bridge returns the code it read.",
          "The practical advantage is latency: with no network involved, scanning feels instantaneous — which is what a seller needs with a line of customers behind them.",
        ],
      },
      {
        heading: "Updating without an app store",
        paragraphs: [
          "Publishing to a store adds a wait no customer wants. The app updates itself: it downloads the APK with DownloadManager and, before installing it, verifies the SHA-256 and the signature, so it never installs a file other than the one I uploaded.",
          "Without that verification, an automatic update is a security risk, not a convenience.",
        ],
      },
    ],
  },
  "pruebas-que-antecipan": {
    title: "22 Tests, Playwright, and k6: What Proves My API Can Handle the Load",
    excerpt:
      "A point-of-sale system can't discover its limit on the first day of inventory. Here's how I tested it before a customer ever arrived.",
    tags: ["testing", "Playwright", "k6"],
    sections: [
      {
        heading: "Three different layers",
        paragraphs: [
          "Unit tests cover the logic: discounts, currency conversion, inventory rules. There are 22 of them and they run in seconds. They say nothing about whether the screen works — and they don't pretend to.",
          "Playwright covers the full flow in three browsers: signing in, collecting payment, and viewing the report. That's where you see whether a change to the API broke something the logic doesn't touch.",
          "k6 covers load: how many operations per second the API can handle before it degrades. That number is what determines what I can promise a customer running several checkout lanes.",
        ],
      },
      {
        heading: "What I do with each result",
        paragraphs: [
          "A broken unit test stops the change. A broken E2E test means the contract between the interface and the API needs reviewing. A k6 run that degrades sooner than expected forces a look at queries, indexes, or the size of the sync queue.",
          "The most valuable part is that all three run equally easily: if testing is costly, it doesn't get done.",
        ],
      },
    ],
  },
  "php-a-react-sin-parar": {
    title: "Academic Systems in PHP: What I Learned Keeping One Alive",
    excerpt:
      "Three years maintaining a university's system: reports, grade records, and degrees, on cycles that can't be interrupted.",
    tags: ["PHP", "MVC", "PostgreSQL"],
    sections: [
      {
        heading: "The academic cycle doesn't wait",
        paragraphs: [
          "At a university there are dates that don't move: grade records, degrees, and midterm exams. The system has to be available during those weeks, so the real work was making changes land without stopping the service.",
        ],
      },
      {
        heading: "MVC with PostgreSQL",
        paragraphs: [
          "The system was built with PHP in an MVC pattern over PostgreSQL, with Bootstrap on the front end. The most delicate part wasn't the interface: it was the reports, which cross-reference courses, sections, and periods, and have to match the grade records.",
          "Working with SCRUM and XP helped keep every delivery small and reviewable — the only way to change something in production without surprises.",
        ],
      },
      {
        heading: "What I take away",
        paragraphs: [
          "An old system that's in use is worth more than a new one with no users. Learning to read code I didn't write, and to modify it without breaking what already works, is the skill I use most today — even in React projects.",
        ],
      },
    ],
  },
};
