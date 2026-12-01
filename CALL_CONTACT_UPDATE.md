# Direct phone contact update

- Floating contact action now uses a phone handset icon and the existing shared `tel:` link.
- Desktop and mobile navigation use Call Us with a phone icon.
- Find Us retains its existing phone number and removes the redundant messaging action.
- Directions, responsive layout and other website features are retained.
- The phone number remains in `src/data/siteContent.ts`.
- Generated `.next` output, TypeScript build cache and local `.git` history are not included. Rebuild from source (`npm ci`, then `npm run build`).
