import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LINK = '</llms.txt>; rel="describedby"; type="text/plain"';

const HOMEPAGE_MARKDOWN = `# Sentiera Technologies Limited

Be the business AI recommends.

Your buyers are asking AI who to shortlist. Make sure it can explain what you do.

Sentiera Technologies is an AI-native digital marketing services company that also builds and deploys technology products. We run SEO and answer-engine optimisation (AEO), and build websites and creative work. Our products are Cortex, a free AI visibility snapshot, and Sourza, a B2B procurement marketplace in development.

Nobody controls what an AI assistant says. We control how clearly your business is stated.

## Start here

- [Get your free Cortex Snapshot](https://www.sentieratech.com/cortex)
- [Book your Complimentary Visibility Review](https://www.sentieratech.com/contact)

## Services

- [Services](https://www.sentieratech.com/services): Search and AI visibility, and branding and go-to-market.
- [AEO agency in Abu Dhabi and Dubai](https://www.sentieratech.com/aeo-agency-abu-dhabi): AI-ready website build.
- [AI visibility retainer](https://www.sentieratech.com/ai-visibility-retainer-gcc): Ongoing content, video and digital PR.
- [Branding and GTM](https://www.sentieratech.com/services/branding-gtm): Positioning, messaging, identity and launch.
- [B2B use cases](https://www.sentieratech.com/use-cases): Six problems we fix.

## Products

- [Cortex](https://www.sentieratech.com/cortex): a free snapshot of how clearly your public pages state who you are and what you offer.
- [Sourza](https://www.sentieratech.com/products/sourza): a B2B procurement marketplace for the GCC, in development.

## Company

- [About Sentiera](https://www.sentieratech.com/about)
- [Resources](https://www.sentieratech.com/resources)
- [Contact](https://www.sentieratech.com/contact): hello@sentieratech.com

Agent index: https://www.sentieratech.com/llms.txt
`;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const acceptsMarkdown = request.headers.get("accept")?.includes("text/markdown");

  if (pathname === "/" && acceptsMarkdown) {
    return new NextResponse(HOMEPAGE_MARKDOWN, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Link: LINK,
        Vary: "Accept",
      },
    });
  }

  const response = NextResponse.next();
  if (pathname === "/") {
    response.headers.set("Link", LINK);
    response.headers.set("Vary", "Accept");
  }
  return response;
}

export const config = {
  matcher: ["/"],
};
