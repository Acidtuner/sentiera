export type ResourceSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type ResourceArticle = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  isoDate: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
  paragraphs: string[];
  sections?: ResourceSection[];
};

export const resources: ResourceArticle[] = [
  {
    slug: "get-cited-in-google-ai-overviews",
    title: "How to get your business cited in Google AI Overviews",
    excerpt: "Google says optimising for AI Overviews is still SEO: no special markup, no llms.txt benefit, no guarantees. What its guidance says and how to measure it.",
    date: "8 December 2026",
    isoDate: "2026-12-08",
    readTime: "8 min",
    paragraphs: [], // body lives in content/<slug>.md and renders from src/app/resources/<slug>
  },
  {
    slug: "why-chatgpt-doesnt-mention-my-company",
    title: "Why doesn't ChatGPT mention my company?",
    excerpt: "ChatGPT can only use what it can find, understand and trust. Why a company gets left out, how to check, and what a free diagnostic can and cannot show.",
    date: "8 December 2026",
    isoDate: "2026-12-08",
    readTime: "7 min",
    paragraphs: [], // body lives in content/<slug>.md and renders from src/app/resources/<slug>
  },
  {
    slug: "make-your-website-easier-for-ai-to-cite",
    title: "How to make your website easier for AI models to read and cite",
    excerpt: "Put facts in visible text, one clear page per service, and keep schema faithful to the page. What helps AI models read and cite a site, and what doesn't.",
    date: "8 December 2026",
    isoDate: "2026-12-08",
    readTime: "7 min",
    paragraphs: [], // body lives in content/<slug>.md and renders from src/app/resources/<slug>
  },
  {
    slug: "who-keeps-the-commission",
    title: "When the agent does the shortlisting, who keeps the commission?",
    excerpt:
      "When an agent reads widely and hands the buyer three names, the provider no longer has to buy that first click. The listing fee gets harder to justify.",
    date: "1 December 2026",
    isoDate: "2026-12-01",
    readTime: "4 min",
    image: "/resources/who-keeps-the-commission.jpg",
    imageAlt: "A fading directory list beside an AI assistant handing a buyer three highlighted cards, with coins flowing back to a provider",
    paragraphs: [
      "A family in Pune asks an AI assistant for a health plan that suits two parents in their forties and two school-age children. A buyer in Dubai asks the same kind of assistant for a CNC shop that can machine 200 aluminium housings to a drawing.",
      "Neither starts on a comparison site. Both get a short answer: three names, a line on why each fits, and a few questions to ask next.",
      "That is a small change in how people start. For the businesses on the other side of that answer, it changes the economics.",
    ],
    sections: [
      {
        heading: "What were directories really selling?",
        paragraphs: [
          "For years, if you wanted an insurance plan or a supplier, you started on a directory or a comparison site. It gave you discovery: everyone in one place. Comparison: filters, prices, features side by side. And some trust: reviews, ratings, a badge that said someone had looked.",
          "Providers paid for that, through listing fees, lead fees or a commission on the sale. Not because they loved the directory, but because the directory owned the buyer's first click.",
        ],
      },
      {
        heading: "Who keeps the commission when the agent does the shortlisting?",
        paragraphs: [
          "When an agent reads widely and hands the buyer three names, the provider no longer has to buy that first click. The listing fee gets harder to justify. If the agent sends the buyer straight to the provider, part of what used to go to the middleman can come back into the provider's margin. That is why providers have a reason to want this shift, not just buyers: the buyer gets a shorter path, and the provider can get a better deal.",
          "But the money moves; it doesn't vanish. Some of it goes back to the buyer as a sharper price. Some of it goes into being findable by agents: clear facts, consistent details, content that answers real questions. And the agent platforms may look for their own share, through ads or referral fees, the way search did.",
          "So the honest version is this: you stop renting the buyer and start earning the recommendation.",
        ],
      },
      {
        heading: "Which middlemen get squeezed?",
        paragraphs: [
          "Not all of them. A commission for being listed shrinks. A fee for doing the work survives: getting the quotes, handling the paperwork or the claim, seeing the job through. Middlemen who only list lose their margin. Those who own the outcome still do work an agent doesn't.",
          "In regulated categories like insurance in India, comparison platforms are licensed intermediaries, and buying still runs through regulated channels. They become less central to where people start, not redundant. A lot of what agents read still comes from directories too, along with a brand's own website, reviews and press.",
        ],
      },
      {
        heading: "Is the agent just a new middleman?",
        paragraphs: [
          "In a way, yes, and a more concentrated one. A directory gave you a list and left the choice to you. An agent gives you two or three names and a reason. Agentic search is a recommendation engine.",
          "It also starts with more trust than a comparison site, for structural reasons rather than proven accuracy. You asked the question yourself. The answer is written for your situation. There is no sponsored badge in sight. So it feels like it is working for you, not for whoever paid to be listed.",
          "That trust is assumed, not earned. Agents still get facts wrong, and most people never check what the answer was built from. If paid placement comes into the answers, people may start weighing each one the way they now weigh search results.",
          "So the commission doesn't vanish; it moves towards the new recommender. Brands agents can read clearly stand a better chance of being named without paying for the slot. Others may end up paying the agent's platform the way they once paid the directory.",
          "The agent recommends, but it can only recommend what it can read and trust.",
        ],
      },
      {
        heading: "What does an agent read to decide who to name?",
        paragraphs: [
          "Not your ad. Not your paid slot.",
          "It reads what is written about you: on your own site, in listings, reviews and press. What you do, for whom, where. If your site says one thing, your listing another and your reviews a third, the agent has less to go on. If your services page is a slogan and a contact form, it has almost nothing.",
        ],
      },
      {
        heading: "How does a brand get named, not just listed?",
        paragraphs: [
          "Clear facts, stated plainly. Consistent details everywhere you appear. Pages an agent can read and parse, that answer the questions a buyer would ask. Being listed still helps. Being legible to the agent is what gives you a real chance at the answer, and at the margin that comes with it.",
          "This is the work we do at Sentiera Technologies, for businesses across India and the GCC. Our Complimentary Visibility Review is a 45-minute session on how your business shows up in Google and in AI answers, followed by a short written summary of what we'd address first. We don't promise you will be named. We help make the facts about you clear and consistent, in words an agent can use.",
          "[Book a Complimentary Visibility Review](/contact).",
        ],
      },
    ],
  },
  {
    slug: "aeo-vs-seo",
    title: "Is AEO just SEO? The myths, and what actually changed in AI search",
    excerpt: "Google says optimising for AI search is still SEO. What changed is how answers are built: one question now fans out into many searches.",
    date: "24 November 2026",
    isoDate: "2026-11-24",
    readTime: "8 min",
    image: "/resources/aeo-vs-seo.jpg",
    imageAlt: "Search result bars fanning into a single geometric answer block",
    paragraphs: [
      "Google says optimising for AI search is still SEO. What changed is how answers are built: one question now fans out into many searches. For most firms, that means you don't need a separate AEO programme. You need SEO that answers more of the questions your buyers actually ask, and a better way to check whether it's working.",
      "A note on terms. Search engine optimisation (SEO) helps search engines find, understand and show your pages. Answer engine optimisation (AEO) and generative engine optimisation (GEO) are newer names for work aimed at AI-generated answers, such as Google's AI Overviews and AI Mode, or ChatGPT.",
    ],
    sections: [
      {
        heading: "Why is this question coming up now in the GCC?",
        paragraphs: [
          "A Google core update began on 10 November 2026. Google says it applies globally and to all languages, and may take up to two weeks to roll out.",
          "Two days later, on 12 November, Google brought its Gemini 4 Hydrogen model to Search, calling it \"the biggest model upgrade to Search yet\". Search Engine Journal reported the same day that Hydrogen became the default model in AI Mode, and quoted Robby Stein, Google's VP of Product for Search, saying it is also \"being used for your hardest questions in AI Overviews.\"",
          "This matters in the Gulf because AI Mode has worked in Modern Standard Arabic since 8 October 2025. Google says Hydrogen gives \"more highly nuanced and helpful responses across all supported AI Mode languages.\"",
        ],
      },
      {
        heading: "What does Google say about AEO and GEO?",
        paragraphs: [
          "Google's guide to generative AI features answers this directly:",
          "\"From Google Search's perspective, optimizing for generative AI search is optimizing for the search experience, and thus still SEO.\"",
          "The reason, Google says, is that its AI features \"are rooted in our core Search ranking and quality systems.\" They retrieve pages from the normal Search index, then build an answer from them.",
          "The same guide makes a useful point about keywords. Google says its AI systems \"can understand synonyms and general meanings,\" so \"you don't have to worry that you don't have enough 'long-tail' keywords.\"",
          "Our reading is that the foundations are SEO foundations: crawlable pages, useful content, a clear structure. What has moved is the unit that matters. It is less the exact keyword and more whether your pages state plainly who you are, what you offer and who it is for, so a system can match them to the meaning of a question.",
        ],
      },
      {
        heading: "Do you need llms.txt, special schema or \"chunked\" pages?",
        paragraphs: [
          "For Google Search, no. Google's guide lists several things you can ignore:",
        ],
        list: [
          "**llms.txt and other AI text files.** Creating them \"will neither harm nor help your site's visibility or rankings in Google Search, as Google Search ignores them.\"",
          "**Special markup.** Structured data \"isn't required for generative AI search, and there's no special schema.org markup you need to add.\" Google still recommends it for rich results, the enhanced listings in normal search.",
          "**\"Chunking\" content.** There is \"no requirement to break your content into tiny pieces\" for AI to understand it.",
          "**Inauthentic mentions.** Seeking them across the web \"isn't as helpful as it might seem\", Google says, because its AI features depend on the same systems that block spam.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "The caveat: this guide covers Google Search only. It says nothing about how ChatGPT or other assistants treat these files.",
        ],
      },
      {
        heading: "What actually changed in November 2026?",
        paragraphs: [
          "The biggest practical change is query fan-out. Google defines it as \"a set of concurrent, related queries generated by the model\" to find more relevant results for a question. In plain terms, one question from a buyer becomes several searches running at once, each on a subtopic.",
          "Google says Hydrogen \"supercharges\" this technique, \"conducting simultaneous queries across all the relevant subtopics\" and \"connecting you to a broader range of helpful links than before.\" Google gives no counts for how much broader.",
          "Hydrogen also arrived two days into the core update, so any movement you saw in mid-November mixes two changes.",
        ],
      },
      {
        heading: "Is Google the whole picture?",
        paragraphs: [
          "No. Different AI services lean on different kinds of sites.",
          "CiteCurrent's November 2026 report found that Google AI Overviews drew 32% of their citations from social and video sites, mostly YouTube. ChatGPT drew 32% of its citations from news and review publishers. Google AI Mode drew 40% from companies' own sites, a class that in CiteCurrent's report also includes retailers and marketplaces. The caveat is important: CiteCurrent asked 80 questions, three times each, on one day (12 November), from the United States. Perplexity and Microsoft Copilot weren't covered, and the report itself says \"a citation does not show that a page shaped the answer.\"",
          "What carries over is that one SEO programme can serve several AI services, but each needs checking on its own.",
        ],
      },
      {
        heading: "What does this mean for a brand selling in the GCC?",
        paragraphs: [
          "This section is Sentiera's view, built on the sources above.",
          "Buyers are asking longer questions. When Google launched AI Mode in Arabic, it said early users in countries where AI Mode was already live were asking questions \"two or three times the length of traditional search queries.\" With fan-out, each part of that question can trigger its own search.",
          "For an industrial or B2B firm, a buyer might ask in one go who supplies a product in the UAE, what certifications they hold and whether they serve Saudi Arabia too. Each sub-question needs a clear answer somewhere on your site.",
          "Language matters too. If your buyers search in Arabic, the pages that answer them need to exist in Arabic.",
        ],
      },
      {
        heading: "What should your team do first?",
        paragraphs: [
          "None of these steps guarantees that you'll appear in an AI answer. They make it easier for any search system to understand you.",
        ],
        list: [
          "**One clear page per service, and per question buyers ask.**",
          "**State the basics plainly.** Who you are, where you operate, what you offer and who it is for, in text a person and a machine can both read.",
          "**Keep structured data for rich results.** It's one good way to state facts clearly, but don't expect it to win AI answers on its own.",
          "**Open the Generative AI performance report in Search Console.** Google rolled it out to all sites on 31 August 2026. It shows impressions in AI Overviews and AI Mode by page, country, device and date. Sites with few impressions in AI features may not see it.",
          "**Test your key buyer questions on more than one AI service.** Ask in English, and in Arabic if your buyers do, and note what each one says about you.",
        ],
      },
      {
        heading: "What can't Google's guide tell you?",
        paragraphs: [
          "Google's guide doesn't tell you how ChatGPT or other assistants choose their sources. And the Search Console report counts impressions, meaning times a link to your site was shown. It doesn't tell you whether an answer named you, recommended you or described you correctly. That needs separate checks, which we cover in [Cited isn't recommended: what to measure in AI search](/resources/measure-ai-visibility).",
        ],
      },
      {
        heading: "How can Sentiera help?",
        paragraphs: [
          "Our view is that most firms need the SEO basics done with AI answers in mind, rather than a separate AEO programme. That's the work we do.",
        ],
        list: [
          "**AI infrastructure & readiness.** A project build where we rework your site's content so AI systems can read and cite it: one clear page per service, plain statements of who you are, where you operate and what you offer, and answers to the questions your buyers actually ask.",
          "**AI visibility retainer.** Ongoing content, video and digital PR, so what's said about you on your own site and elsewhere stays current.",
          "**Complimentary Visibility Review.** A conversation with one of our specialists, if you want to talk through what you've found before deciding anything.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "None of this guarantees that an AI answer will name or recommend you.",
        ],
      },
      {
        heading: "In short",
        paragraphs: [
          "Google says optimising for AI search is still SEO. What changed is how answers are built: one question now fans out into many searches.",
        ],
        list: [
          "Google's own guide calls AEO and GEO work \"still SEO\" for Google Search.",
          "For Google, llms.txt, special schema and chunked pages aren't needed. Other assistants may differ.",
          "Query fan-out means each part of a buyer's question can become its own search, so each part needs an answer on your site.",
          "Different AI services cite different kinds of sites, so check each one separately.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "For a lighter first step, the free Cortex snapshot shows how clearly your public pages state who you are and what you offer. It runs on xAI's model only, so it isn't a view of ChatGPT, Gemini or other services. Gemini and Claude are expected with the paid version. It's a diagnostic indicator and doesn't guarantee rankings, citations or leads. [Check your brand with Cortex](/cortex).",
          "When you'd rather talk it through, [book a Complimentary Visibility Review](/contact). A specialist will walk you through how clearly your public pages describe your company, and where we'd start.",
        ],
      },
      {
        heading: "Sources",
        paragraphs: ["All opened and checked on 24 Nov 2026."],
        list: [
          "Google Search Central, \"Optimizing your website for generative AI features on Google Search\", last updated 10 Jul 2026. [developers.google.com](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (Google Search only.)",
          "Google, Robby Stein, \"Google Search gets a major upgrade with Gemini 4 Hydrogen\", 12 Nov 2026. [blog.google](https://blog.google/products-and-platforms/products/search/gemini-4-hydrogen-search-upgrade/) (No counts given for the broader range of links.)",
          "Search Engine Journal, Matt G. Southern, \"Google Makes Gemini 4 Hydrogen The Default Model In AI Mode\", 12 Nov 2026. [searchenginejournal.com](https://www.searchenginejournal.com/google-gemini-4-hydrogen-default-ai-mode/597096/) (Source for \"default model in AI Mode\" and the Stein quote on AI Overviews.)",
          "Google Search Status Dashboard, \"November 2026 core update\", began 10 Nov 2026. [status.search.google.com](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc)",
          "Google MENA Blog, \"Introducing AI Mode in Arabic\", 8 Oct 2025. [blog.google](https://blog.google/intl/en-mena/product-updates/explore-get-answers/introducing-ai-mode-in-arabic/)",
          "CiteCurrent, Jonathan Greenfield, \"Which sources AI search engines cite, November 2026\", published 16 Nov 2026, updated 23 Nov 2026. [citecurrent.com](https://citecurrent.com/reports/2026-11/) (80 questions, 3 runs each, one day, US only, no Perplexity or Copilot.)",
          "Google Search Console Help, \"Generative AI performance report (Search)\", rolled out to all sites 31 Aug 2026. [support.google.com](https://support.google.com/webmasters/answer/16984139?hl=en)",
        ],
      },
    ],
  },
{
    slug: "no-position-one",
    title: "There's no position one any more: what personalised AI answers mean for your brand",
    excerpt: "Google has begun tailoring AI Mode and AI Overviews to each person's recent searches, so two buyers can see different answers.",
    date: "24 November 2026",
    isoDate: "2026-11-24",
    readTime: "8 min",
    image: "/resources/no-position-one.jpg",
    imageAlt: "A single rank marker dissolving into overlapping answer cards",
    paragraphs: [
      "Google has begun tailoring AI Mode and AI Overviews to each person's recent searches, so two buyers can see different answers. Google hasn't said which countries get this yet, so in the GCC it's something to test rather than assume. Either way, a single rank position now tells you less than it used to.",
    ],
    sections: [
      {
        heading: "Why does this matter for a monthly rank report?",
        paragraphs: [
          "If your team gets a monthly report that lists where the site ranks for a set of keywords, that report answers a narrow question: where did one page appear, in one check, for one search?",
          "AI answers make that question harder to answer. On 12 November 2026, Google brought its Gemini 4 Hydrogen model to Search, and Search Engine Journal reported that it became the default model in AI Mode. Eleven days later, Google announced more personal answers. Both changes affect what a buyer actually sees.",
          "This piece is about what happens when answers differ from person to person, and what to report instead.",
        ],
      },
      {
        heading: "What did Google change on 23 November 2026?",
        paragraphs: [
          "In a post on 23 November, Robby Stein, Google's VP of Product for Search, announced two things.",
          "First, more personal answers. Google said people will \"start seeing more personally relevant responses in AI Overviews and AI Mode, tailored to your recent search context.\" Its example is someone planning a trip who can pick up where they left off in a new search, without starting over.",
          "Second, more connected apps. People can now opt in to connect Google Wallet to Personal Intelligence in AI Mode, with Drive and the Gemini app \"in the coming weeks.\" These join Gmail, Calendar and Photos, which could already be connected.",
          "Users stay in control. Google says people can adjust or turn off personalisation at any time in their Search settings. Its help page adds that AI Mode personalisation is available to people aged 18 or over who have history and personalised recommendations turned on, and that \"AI Mode might not always get personalization right.\"",
          "The caveat: the 23 November post doesn't say which countries get the recent-search personalisation.",
        ],
      },
      {
        heading: "Is there still a position one?",
        paragraphs: [
          "This section is Sentiera's view.",
          "In the old sense, less and less. A rank check is usually one view: one search, often signed out, from one location, at one moment. That view still has value. It tells you whether your page is in Google's index and roughly where it sits for that query.",
          "What it can't show is the answer a specific buyer gets. AI answers already varied from run to run and from one model to another. Now they can also vary with each person's recent searches. Two procurement managers asking the same question in the same week may not see the same suppliers.",
          "So we wouldn't stop tracking rankings. We'd stop treating them as the headline.",
        ],
      },
      {
        heading: "Do AI answers still send clicks?",
        paragraphs: [
          "Fewer than before, on the searches where they appear, according to one field experiment.",
          "Saharsh Agarwal and Ananya Sen ran a study in which some users saw Google with AI Overviews and others saw it without. On searches where an AI Overview appeared, AI Overviews cut outbound organic clicks by 39.8% and increased zero-click searches by 34.5%.",
          "The caveats matter. This is a working paper that hasn't completed peer review. It covers 1,065 participants in the US, with data collected from 7 January to 10 February 2026 through a Chrome extension. The effect applies only to searches that showed an AI Overview, not to all searches, and the study wasn't run in the GCC. The authors describe their AI Mode results as exploratory.",
          "It's still a useful signal. If fewer clicks follow AI answers, traffic alone will understate how often buyers meet your brand.",
        ],
      },
      {
        heading: "What should you report instead of rankings?",
        paragraphs: [
          "This is our suggested reporting set. It isn't a standard, and none of it guarantees a result.",
        ],
        list: [
          "**Answer share across a small, fixed set of buyer questions.** Around 10 real buyer questions, kept stable, is enough to start. Record how often your brand is cited, mentioned, recommended and described correctly. We explain those four results in [Cited isn't recommended: what to measure in AI search](/resources/measure-ai-visibility).",
          "**Repeated runs, per service.** Ask each question more than once, on each AI service separately, because answers vary.",
          "**Search Console's Generative AI performance report.** It's free and rolled out to all sites on 31 August 2026. It shows impressions in AI Overviews and AI Mode by page, country, device and date. It counts how often a link to your site was shown, not whether you were named, and sites with few impressions may not see it.",
          "**Enquiries that mention AI search.** Ask new leads how they found you, and record when the answer is ChatGPT, Gemini or Google's AI answers.",
          "**Rankings, as a supporting line.** Still useful for spotting technical problems, but no longer the headline.",
        ],
      },
      {
        heading: "What does this mean for buyers in the GCC?",
        paragraphs: [
          "Be careful here, because the facts are still unclear.",
          "AI Mode has worked in Modern Standard Arabic since 8 October 2025, so Gulf buyers can already ask in Arabic or English. But Google hasn't said where the 23 November personalisation is live. Its help page says the related memory feature in AI Mode \"is available in the US, in English.\" The same help page also notes that Google is updating these settings, so they may not match what you see.",
          "So we wouldn't assume personalised AI answers are live in the UAE or Saudi Arabia yet. We'd test it:",
        ],
        list: [
          "Run your key buyer questions from a UAE connection, and from Saudi Arabia if you sell there.",
          "Compare a signed-in browser with a signed-out or private one.",
          "Ask in English and in Arabic.",
          "Record the date, so you can compare later.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "If answers differ between signed-in and signed-out views, personalisation may be reaching your market. If they don't, your report can say so, with the date.",
        ],
      },
      {
        heading: "What can't this tell you?",
        paragraphs: [
          "Nobody outside Google can see every personalised answer. Any test is a sample. The click study is from the US and covers AI Overviews only. And Google's own pages don't yet confirm where personalisation is live, so any statement about the GCC should carry a date and be rechecked.",
        ],
      },
      {
        heading: "How can Sentiera help?",
        paragraphs: [
          "If your monthly report still leads with rankings, the reporting set above is something your own team can run. Where we help is with what your pages give AI answers to work with.",
        ],
        list: [
          "**AI infrastructure & readiness.** A project build that reworks your site's content so AI systems can read and cite it, with clear service pages and answers to the questions buyers ask, whatever their recent searches were.",
          "**AI visibility retainer.** Ongoing content, video and digital PR, so what's said about you stays current as answers shift.",
          "**Complimentary Visibility Review.** A conversation with one of our specialists, if you want to talk through what you've found before deciding anything.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "None of this guarantees how a personalised answer will treat your brand. It gives every version of the answer clearer facts to draw on.",
        ],
      },
      {
        heading: "In short",
        paragraphs: [
          "Google has begun tailoring AI Mode and AI Overviews to each person's recent searches, so two buyers can see different answers.",
        ],
        list: [
          "Google hasn't said which countries get recent-search personalisation, and AI Mode memory is listed as US and English only. Test from the UAE rather than assume.",
          "A rank check is one view. Keep it, but don't make it the headline.",
          "One US field experiment found fewer outbound clicks on searches where AI Overviews appeared.",
          "Report answer share across fixed buyer questions, Search Console's AI impressions and enquiries that mention AI search.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "For a lighter first step, the free Cortex snapshot shows how clearly your public pages state who you are and what you offer. It runs on xAI's model only, so it isn't a view of ChatGPT, Gemini or other services. Gemini and Claude are expected with the paid version. It's a diagnostic indicator and doesn't guarantee rankings, citations or leads. [Check your brand with Cortex](/cortex).",
          "When you'd rather talk it through, [book a Complimentary Visibility Review](/contact). A specialist will walk you through how clearly your public pages describe your company, and where we'd start.",
        ],
      },
      {
        heading: "Sources",
        paragraphs: ["All opened and checked on 24 Nov 2026 unless noted."],
        list: [
          "Google, Robby Stein, \"A more tailored Google Search that's uniquely yours\", 23 Nov 2026. [blog.google](https://blog.google/products-and-platforms/products/search/google-search-personal-intelligence-apps/) (Doesn't say which countries get the recent-search personalisation.)",
          "Google Search Help, \"How AI Mode in Search personalizes responses for you\". [support.google.com](https://support.google.com/websearch/answer/17212611?hl=en) (Undated; the page says its settings are being updated and may not match.)",
          "Google, Robby Stein, \"Google Search gets a major upgrade with Gemini 4 Hydrogen\", 12 Nov 2026. [blog.google](https://blog.google/products-and-platforms/products/search/gemini-4-hydrogen-search-upgrade/)",
          "Search Engine Journal, Matt G. Southern, \"Google Makes Gemini 4 Hydrogen The Default Model In AI Mode\", 12 Nov 2026. [searchenginejournal.com](https://www.searchenginejournal.com/google-gemini-4-hydrogen-default-ai-mode/597096/)",
          "Saharsh Agarwal and Ananya Sen, \"The Impact of Google AI Overviews on Publisher Traffic and User Experience: Evidence from a Field Experiment\", SSRN working paper, posted 3 Apr 2026, last revised 8 Jul 2026. [papers.ssrn.com](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6513059) (Working paper; 1,065 US participants; 7 Jan to 10 Feb 2026; effect conditional on an AI Overview appearing; AI Mode results exploratory.)",
          "Google MENA Blog, \"Introducing AI Mode in Arabic\", 8 Oct 2025. [blog.google](https://blog.google/intl/en-mena/product-updates/explore-get-answers/introducing-ai-mode-in-arabic/)",
          "Google Search Console Help, \"Generative AI performance report (Search)\", rolled out to all sites 31 Aug 2026. [support.google.com](https://support.google.com/webmasters/answer/16984139?hl=en)",
        ],
      },
    ],
  },
  {
    slug: "measure-ai-visibility",
    title: "Cited isn't recommended: what to measure in AI search",
    excerpt: "Cited, mentioned and recommended are different results. Measure all three, and whether the answer gets your offer right, across repeated runs.",
    date: "24 November 2026",
    isoDate: "2026-11-24",
    readTime: "9 min",
    image: "/resources/measure-ai-visibility.jpg",
    imageAlt: "Four separate markers for a citation, a mention, a recommendation and an accurate description",
    paragraphs: [
      "Cited, mentioned and recommended are different results. Measure all three, and whether the answer gets your offer right, across repeated runs. A single \"AI visibility score\" can hide which of these you're actually getting, and on which AI service.",
    ],
    sections: [
      {
        heading: "Why does this matter now?",
        paragraphs: [
          "If a vendor, a tool or an agency has shown you an AI visibility number, it helps to know what was counted before you act on it.",
          "On 12 November 2026, Google brought its Gemini 4 Hydrogen model to Search, and Search Engine Journal reported that it became the default model in AI Mode the same day. Any citation data that spans that date mixes answers from two different models.",
          "Language is the other factor. Google's AI Mode has worked in Modern Standard Arabic since October 2025, alongside English. We'd test questions in both languages rather than assume one stands in for the other.",
        ],
      },
      {
        heading: "What's the difference between being cited, mentioned and recommended?",
        paragraphs: [],
        list: [
          "**Cited.** Your page's URL is listed as a source for the answer.",
          "**Mentioned.** Your brand is named in the answer text.",
          "**Recommended.** The answer suggests you for the buyer's need, for example as one of the suppliers to contact.",
          "**Accurate.** The answer gets your offer, your location and your services right.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "They don't always go together. A page can be cited as a source while a competitor is the one recommended. A brand can be named with the wrong service attached.",
        ],
      },
      {
        heading: "Why does the same question give different answers?",
        paragraphs: [
          "Because AI answers vary from one run to the next, and from one service to another.",
          "CiteCurrent's November 2026 report asked the same 80 questions three times each on four services. Even whether an answer cites anything at all varied: 34 of ChatGPT's 240 answers had no citations, and 107 of Gemini's 240 had none. The caveat: this was one day (12 November), from the United States, and the report notes that \"a citation does not show that a page shaped the answer.\"",
          "There is also some memory in the pattern. A September 2026 study by Benjamin Tannenbaum found that a brand's earlier visibility tended to persist into the next run. When a brand had not been mentioned before and its own site wasn't in the current results, the next-run mention rate was 1.6% on GPT and 1.9% on Gemini. When it had been mentioned before and its site was in the results, the rate was 80.5% and 83.7%.",
          "So ask each question more than once, on each service, and look at the pattern rather than any single answer.",
        ],
      },
      {
        heading: "Does your own site make a difference to being named?",
        paragraphs: [
          "The Tannenbaum study suggests it is closely linked. It looked at unbranded prompts, meaning questions that don't name the brand, on GPT and Gemini.",
        ],
        list: [
          "When neither the brand's own site nor a search for the brand appeared in what the AI retrieved, the brand was named in 2.8% of GPT runs and 3.8% of Gemini runs.",
          "When the brand's own site was cited, but there was no search for the brand, that rose to 49.0% and 58.4%.",
          "When both happened, it reached 91.4% and 100%.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "Read this with care. The author is the founder and CEO of Aiso, which sells AI-search measurement software, and he discloses that as a conflict of interest. The data comes from 34,960 runs across 75 anonymised Aiso client projects between June and September 2026. The paper calls its model \"observational, not a causal description\" of how the engines work. It also says that when the brand's own site wasn't cited, that doesn't mean the AI saw no information about the brand at all.",
          "So this is an association, not a recipe. It doesn't mean \"get your site cited and you'll be named\", though it suggests clear, findable pages about your brand are part of the picture.",
        ],
      },
      {
        heading: "Do mentions elsewhere on the web matter?",
        paragraphs: [
          "They appear to. An Ahrefs study of 75,000 brands, published in May 2025, found that branded web mentions correlated with brand visibility in Google AI Overviews at 0.664. Backlinks correlated at 0.218.",
          "The caveats: the study covers Google AI Overviews only, and only brands with an Ahrefs Domain Rating above 40. It uses Spearman correlation, and Ahrefs itself says \"correlation ≠ causation.\" It was also measured with Ahrefs' own Brand Radar product, and it predates this month's model change.",
          "Our reading: what other credible sites say about you is likely to matter alongside what your own site says. That is an argument for real coverage, trade press and accurate listings, not for chasing mentions. Google's own guide warns that seeking inauthentic mentions isn't as helpful as it might seem.",
        ],
      },
      {
        heading: "What can you measure for free today?",
        paragraphs: [
          "Start with Google Search Console. Its Generative AI performance report was rolled out to all sites worldwide on 31 August 2026. It shows impressions in AI Overviews and AI Mode, meaning how many times a link to your site was shown. You can break that down by page, country, device and date.",
          "It has limits. It counts impressions, so it tells you when you were shown as a link, not whether the answer named you, recommended you or described you correctly. Sites with few impressions may not see the report at all.",
          "Google's own guide points site owners to this report. We cover the rest of that guide in [Is AEO just SEO? The myths, and what actually changed in AI search](/resources/aeo-vs-seo).",
        ],
      },
      {
        heading: "What should a GCC brand track?",
        paragraphs: [
          "This is Sentiera's view of a sensible starting set. It isn't a standard, and nothing in it guarantees a result.",
        ],
        list: [
          "**A small, fixed set of buyer questions.** Around 10 questions a real buyer would ask, written the way they'd ask them, is enough to start. Keep the set stable so changes over time mean something.",
          "**English and Arabic.** Ask the same questions in both, if your buyers use both.",
          "**Each AI service separately.** Google AI Mode, AI Overviews, ChatGPT and Gemini cite different kinds of sites, so don't merge them into one number.",
          "**More than one run per question.** One answer is an anecdote. Asking again shows whether it holds.",
          "**Four results per answer.** Cited, mentioned, recommended and accurate, recorded separately.",
          "**Dates and model changes.** Log when you ran each check, and note known changes such as the 12 November model switch.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "Then connect it to the business. If enquiries mention that the buyer found you through an AI answer, record that too.",
        ],
      },
      {
        heading: "What can't these measures tell you?",
        paragraphs: [
          "Every method here samples answers. None of them shows you every answer every buyer sees. The studies above are snapshots. CiteCurrent's was collected from the US on one day, and the other two come from companies that sell measurement tools. Use them to decide what to measure, not to predict your own numbers.",
        ],
      },
      {
        heading: "How can Sentiera help?",
        paragraphs: [
          "The tracking set above is something your own team can run. Where we help is when the answers get your offer wrong or leave you out.",
        ],
        list: [
          "**AI infrastructure & readiness.** If the answers get your offer wrong, the fix usually starts on your own site: clear service pages and plain answers to the questions buyers ask. This project build reworks your content so AI systems can read and cite it.",
          "**AI visibility retainer.** Ongoing content, video and digital PR, the kind of coverage elsewhere that the Ahrefs study associates with visibility.",
          "**Complimentary Visibility Review.** A conversation with one of our specialists, if you want to talk through what you've found before deciding anything.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "For a lighter first step, our free [Cortex snapshot](/cortex) separates two things that often get blurred. \"Website readiness\" looks at how clearly your public pages state who you are and what you offer. \"Observed mention\" records whether a live check mentioned your brand or URL. The two are shown separately. The free check runs on xAI's model only, so it isn't a view of ChatGPT, Gemini or other services. Gemini and Claude are expected with the paid version. It's a diagnostic indicator and doesn't guarantee rankings, citations or leads.",
          "None of this guarantees that an AI answer will cite, name or recommend you.",
        ],
      },
      {
        heading: "In short",
        paragraphs: [
          "Cited, mentioned and recommended are different results. Measure all three, and whether the answer gets your offer right, across repeated runs.",
        ],
        list: [
          "A citation, a mention, a recommendation and an accurate description are four different outcomes.",
          "AI answers vary by run and by service, so test each question several times on each service.",
          "Studies link brand mentions to your own site being found and to coverage elsewhere, but as associations, not guarantees.",
          "Search Console's Generative AI report is free and shows impressions by country, but not whether you were named.",
          "Log dates and model changes, and ask in both English and Arabic.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "If you'd like to talk it through, [book a Complimentary Visibility Review](/contact). A specialist will walk you through how clearly your public pages describe your company, and where we'd start.",
        ],
      },
      {
        heading: "Sources",
        paragraphs: ["All opened and checked on 24 Nov 2026."],
        list: [
          "Benjamin Tannenbaum, \"From Prompt to Recommendation: A Fitted Stage Model of Brand Visibility in AI Search\", arXiv:2609.23162, submitted 19 Sep 2026. [arxiv.org](https://arxiv.org/abs/2609.23162) (Author is founder and CEO of Aiso Boost Ltd.; 34,960 unbranded runs, 75 anonymised Aiso projects, June to September 2026; \"observational, not a causal description\".)",
          "Ahrefs, Louise Linehan, \"An Analysis of AI Overview Brand Visibility Factors (75K Brands Studied)\", 26 May 2025. [ahrefs.com](https://ahrefs.com/blog/ai-overview-brand-correlation/) (AI Overviews only; DR above 40; Spearman correlation; \"correlation ≠ causation\"; measured with Ahrefs Brand Radar.)",
          "CiteCurrent, Jonathan Greenfield, \"Which sources AI search engines cite, November 2026\", published 16 Nov 2026, updated 23 Nov 2026. [citecurrent.com](https://citecurrent.com/reports/2026-11/) (80 questions, 3 runs each, one day, US only.)",
          "Google Search Console Help, \"Generative AI performance report (Search)\", rolled out to all sites worldwide 31 Aug 2026. [support.google.com](https://support.google.com/webmasters/answer/16984139?hl=en)",
          "Google, Robby Stein, \"Google Search gets a major upgrade with Gemini 4 Hydrogen\", 12 Nov 2026. [blog.google](https://blog.google/products-and-platforms/products/search/gemini-4-hydrogen-search-upgrade/)",
          "Search Engine Journal, Matt G. Southern, \"Google Makes Gemini 4 Hydrogen The Default Model In AI Mode\", 12 Nov 2026. [searchenginejournal.com](https://www.searchenginejournal.com/google-gemini-4-hydrogen-default-ai-mode/597096/)",
          "Google Search Central, \"Optimizing your website for generative AI features on Google Search\", last updated 10 Jul 2026. [developers.google.com](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (For the line on inauthentic mentions and the pointer to the Search Console report.)",
          "Sentiera Cortex page, read 24 Nov 2026. [sentieratech.com/cortex](/cortex)",
          "Google MENA Blog, \"Introducing AI Mode in Arabic\", 8 Oct 2025. [blog.google](https://blog.google/intl/en-mena/product-updates/explore-get-answers/introducing-ai-mode-in-arabic/)",
        ],
      },
    ],
  },
  {
    slug: "ai-agents-vs-saas",
    title: "Are AI agents the new SaaS? What GCC companies can use them for now",
    excerpt:
      "AI agents will not replace SaaS wholesale. They take away the parts where the software sits and waits for a person to do the work.",
    date: "19 November 2026",
    isoDate: "2026-11-19",
    readTime: "6 min",
    image: "/resources/ai-agents-vs-saas.jpg",
    imageAlt: "A SaaS dashboard shattering into a pathway of agent nodes ending at a human review",
    paragraphs: [
      "AI agents will not replace SaaS wholesale. They take away parts of it: the parts where the software sits and waits for a person to do the work.",
      "At Sentiera Technologies, we are building for companies in the GCC from Abu Dhabi. Here is what we have learned from replacing a tool with agents ourselves, and what we think it means for a GCC business buying software today.",
    ],
    sections: [
      {
        heading: "What's the difference between an AI agent and SaaS?",
        paragraphs: [
          "SaaS gives a team a tool. The team logs in and does the work inside it. You pay for access, usually per seat.",
          "An AI agent does a defined piece of the work itself. It takes an input, produces an output, and hands it to a person to check. You are no longer paying for a place to do the work. You are paying for work that gets done.",
        ],
      },
      {
        heading: "Will AI agents replace SaaS, or sit alongside it?",
        paragraphs: [
          "Our view: agents take away parts of SaaS applications, not the whole category.",
          "Most software has two kinds of features. Some help a person think, decide or collaborate. Others are passive: they store work, display it or move it to the next person. The passive parts are the ones agents take over first, because an agent can do the step instead of waiting for someone to do it.",
          "The tool does not disappear overnight. It gets thinner, until one day you notice you are paying for features nobody opens.",
        ],
      },
      {
        heading: "What does this look like in practice?",
        paragraphs: [
          "Our team in Bangalore used storyboard software for video work. It did what it promised: it gave us a place to build storyboards. But every frame still depended on a person filling it in.",
          "So we replaced it with a workflow on a self-hosted automation platform, run by specialised AI agents. Each agent handles one step:",
        ],
        list: [
          "One turns the script into a screenplay.",
          "One generates the storyboard slides from the screenplay.",
          "One produces the final art renders.",
        ],
      },
      {
        heading: "A person still signs off",
        paragraphs: [
          "A person reviews and edits the output at every step before it moves on. The agents do the first pass; our team keeps the judgement.",
          "The result was a better cost structure and a faster route to market. Not because the model was clever, but because we redesigned the work around it.",
        ],
      },
      {
        heading: "Where can a GCC company use AI agents today?",
        paragraphs: [
          "Start with the work your team repeats every week and mostly moves from one place to another. Good first candidates:",
        ],
        list: [
          "Turning one input into several outputs. A brief becomes a draft, a draft becomes versions for each channel, and someone signs off.",
          "Preparing documents for review. Pulling details from a quote, a contract or an RFQ into a standard summary before a person checks it.",
          "Keeping content current. Updating product pages, FAQs and listings so customers and AI answer engines see the same, correct information.",
          "First-line enquiries. Sorting and drafting replies to routine questions, with a person approving anything that commits the business.",
        ],
      },
      {
        heading: "The test",
        paragraphs: [
          "The test is simple: if the software only stores or passes along work a person still has to do, an agent can probably do that step.",
        ],
      },
      {
        heading: "What should a GCC buyer ask before buying an AI agent?",
        paragraphs: [
          "Three questions matter more than which model sits underneath.",
          "Does it know our workflow? An agent is only as good as the steps it follows. Our storyboard pipeline works because we know what a good screenplay, storyboard and render look like, and where each one usually goes wrong. Ask the vendor to show you the steps, not just the demo.",
          "Where does a person sign off? No serious business should hand real work to an agent without clear limits, a human approval and a record of what the agent did. In our workflow, nothing moves forward without approval. That is not a weakness of the agent. It is what makes it usable.",
          "Where does our data go, and what does each run cost? Ask where the model runs and whether your data leaves the country. Across the GCC, the UAE, Saudi Arabia and the financial free zones each set their own conditions for sending personal data abroad. A self-hosted workflow lets you choose where it sits. Rules change, so confirm with your advisor. Agents also use storage and compute every time they run, so ask what each run costs and who pays for it. We self-host our own workflow to keep both the data and the cost under control.",
          "How you pay for that work is a separate question. We wrote about it in our piece on outcome-based pricing: https://www.linkedin.com/pulse/outcome-based-pricing-why-software-subscriptions-making-attoor-27trf/",
        ],
      },
      {
        heading: "Why is a thin wrapper around someone else's model a weak product?",
        paragraphs: [
          "If a product is a nice screen on top of someone else's model, the next model update can copy it.",
          "What lasts is everything around the model: the workflow, the steps, the human checks, and the cost discipline. Our gains did not come from a better model. They came from knowing the work well enough to rebuild it.",
          "That is why the best partner for an agent is often not a pure software vendor. It is a team that already knows the workflow inside out and will build the agent around it.",
        ],
      },
      {
        heading: "The real question",
        paragraphs: [
          "For a GCC business, the question is not \"should we buy an AI agent?\" It is \"which part of our software just waits for a person?\"",
          "Which tool in your stack would you replace first?",
        ],
      },
    ],
  },
  {
    slug: "ai-procurement-pipeline",
    title: "The AI procurement pipeline: how to check whether AI recommends you to B2B buyers",
    excerpt:
      "A buyer can start a supplier search by asking an AI tool. If it does not name you, you may never hear about the enquiry you lost.",
    date: "18 November 2026",
    isoDate: "2026-11-18",
    readTime: "6 min",
    image: "/resources/ai-procurement-pipeline.jpg",
    imageAlt: "A website dissolving into a structured pathway toward a recommendation node",
    paragraphs: [
      "A B2B buyer can now start a supplier search by asking an AI tool instead of opening ten websites. If that tool does not name you, you may never hear about the enquiry you lost. Here is how to see where you stand, and what to fix first.",
    ],
    sections: [
      {
        heading: "What has changed in how buyers find suppliers?",
        paragraphs: [
          "A procurement officer used to search, click through to supplier websites and build a shortlist by hand. Now they can ask ChatGPT, Google's AI Overviews or an in-house AI tool to do that first pass: which suppliers in the UAE make stainless steel valves to ASME standards, or which ISO 9001 machining vendors ship to Saudi Arabia.",
          "The tool reads what it can find, picks a few names and summarises them. The buyer often starts from that answer. Your website still matters, but the first impression may now happen in someone else's interface.",
        ],
      },
      {
        heading: "How do you know if AI tools recommend you?",
        paragraphs: [
          "You can check this yourself in about 15 minutes.",
          "Write down five questions your buyers ask before they contact a supplier. Use their words, not yours: the product, the standard, the location, the quantity.",
          "Ask each one in two or three AI tools, such as ChatGPT, Gemini and Google with AI Overviews.",
          "Note three things for each answer. Are you named? Is what it says about you correct? Which sources does it cite or link to?",
          "If competitors appear and you do not, or you appear with the wrong capabilities, the problem is usually not your product. It is that the information AI needs about you is missing, hard to read, or inconsistent.",
        ],
      },
      {
        heading: "Why do AI tools skip a capable supplier?",
        paragraphs: ["It usually comes down to a few things:"],
        list: [
          "Key facts are locked in PDFs or images. Tolerances, materials, certifications and capacities sit in a brochure scan or a product photo, not in text on a page.",
          "One page tries to say everything. A single Products page lists twenty capabilities in a line each, so no page clearly answers any one question.",
          "The basics are not stated plainly. Where you are based, which markets you serve, which standards you meet and typical lead times are not written anywhere a machine can find them.",
          "Your facts disagree with each other. The website, directory listings and LinkedIn page give different addresses, names or product ranges, so an AI cannot be sure which is right.",
        ],
      },
      {
        heading: "What should you fix first?",
        paragraphs: ["Start with what a buyer asks before they ever contact you."],
        list: [
          "Give each core capability its own page, written in plain text, with the specifications buyers compare.",
          "Answer the real questions on the page. Add a short FAQ for each capability: standards, materials, minimum order, lead time, delivery regions.",
          "Add structured data so search engines and AI tools can read your organisation, products and FAQs without guessing.",
          "Make your facts match everywhere. Use the same company name, address, certifications and product names on your site, directories and social profiles.",
          "Check again every month. Ask the same five questions and see what changed.",
        ],
      },
      {
        heading: "Where does Sentiera fit?",
        paragraphs: [
          "None of this guarantees that an AI tool will recommend you. What it does is remove the reasons it cannot.",
          "This is the work we do. From Abu Dhabi, our team rebuilds a B2B brand's website and content so AI tools and search engines can read, understand and cite it, and then keeps it current as buyers' questions change.",
        ],
      },
      {
        heading: "See what AI tells your buyers about you",
        paragraphs: [
          "Send us your website and the three questions your buyers ask most. Our Abu Dhabi team will run them through the main AI tools and show you what comes back: whether you are named, what is said about you, and the first three things we would fix.",
          "Email hello@sentieratech.com with the subject AI visibility check, or call +971 58 573 7464.",
        ],
      },
    ],
  },
  {
    slug: "knowledge-graphs-vs-keywords",
    title: "Knowledge Graphs vs. Keywords: The Technical Shift to Answer Engine Optimisation",
    excerpt:
      "Answer engines do not rank keywords. They map entities and relationships. A knowledge graph is how a brand becomes retrievable.",
    date: "18 November 2026",
    isoDate: "2026-11-18",
    readTime: "4 min",
    image: "/resources/knowledge-graphs-vs-keywords.jpg",
    imageAlt: "A knowledge graph of connected nodes with a central accent node",
    paragraphs: [
      "For over a decade, digital marketing success was measured by keyword density, backlink profiles and organic page rankings. With the mainstream adoption of generative AI search, that measure is no longer enough.",
      "Transitioning to Answer Engine Optimisation is not only a marketing task. It is a data engineering requirement. AI platforms do not read keywords the way legacy search engines did. They map entities, relationships and context. To feed these systems, enterprises need a knowledge graph.",
      "A knowledge graph uses structured data, clear entity relationships and semantic HTML to tell a model exactly who a company is, what it does, and how its products relate to specific industry problems. It turns a static website into a structured source ready for retrieval-augmented generation.",
      "If the current infrastructure still relies on legacy SEO tactics alone, it is being optimised for a version of the internet that is fading. Winning in the era of generative AI means replacing keyword stuffing with structured data that answer engines can trust and retrieve.",
    ],
  },
  {
    slug: "surviving-the-zero-click-web",
    title: "Surviving the Zero-Click Web: Is Your Enterprise Brand Invisible to AI?",
    excerpt:
      "The answer now appears before the click. If the model omits your brand, the deal can be lost before you know the buyer existed.",
    date: "18 November 2026",
    isoDate: "2026-11-18",
    readTime: "4 min",
    image: "/resources/surviving-the-zero-click-web.jpg",
    imageAlt: "A search interface synthesising an answer while a brand silhouette sits outside it",
    paragraphs: [
      "The internet is moving toward a zero-click environment. When a user asks a complex question, AI engines synthesise an answer on the search interface. The user gets the information, and the journey can end before a link is clicked.",
      "Imagine a prospective client asking a model to recommend the top suppliers in your industry and region. If the AI invents incorrect information about your services, or simply omits your brand because the data is inaccessible, the deal is lost without you knowing the prospect existed.",
      "That is a direct threat to enterprise market share. Surviving the zero-click web requires a clear view of how the brand is perceived by large language models. Enterprises need to audit recommendation rates, so identity, location and core services are explicit to natural language systems.",
      "If your brand is invisible to AI, you are invisible to the modern buyer.",
    ],
  },
  {
    slug: "industrial-intelligence",
    title: "Industrial Intelligence: Structuring Legacy Manufacturing Data for the AI Era",
    excerpt:
      "Decades of specifications trapped in PDFs are a liability when procurement bots only read machine-readable data.",
    date: "18 November 2026",
    isoDate: "2026-11-18",
    readTime: "4 min",
    image: "/resources/industrial-intelligence.jpg",
    imageAlt: "Stacked documents transforming into a structured industrial lattice",
    paragraphs: [
      "Traditional manufacturing, logistics and heavy industry brands in the UAE and the wider GCC often hold real enterprise value on outdated digital infrastructure. Decades of specifications, supply-chain data and product catalogues sit in static PDFs or unstructured databases.",
      "In the AI era, those formats are a liability. AI is moving into the shop floor and the procurement chain. Modern procurement agents are built to extract, compare and verify technical capabilities. If they meet a decade-old site with unstructured data, they skip it and move to a competitor whose data is machine-readable.",
      "Enterprises need to convert legacy industrial data into AI-readable assets. That means moving catalogue PDFs into schema-rich web environments and applying precise semantic markup.",
      "For heavy industry, adapting to Answer Engine Optimisation is not a branding exercise. It is how supply-chain capabilities stay digitally verified and accessible to the autonomous procurement systems of tomorrow.",
    ],
  },
  {
    slug: "the-execution-gap",
    title: "The Execution Gap: Why Enterprise AI Requires Both Boardroom Strategy and Deep Engineering",
    excerpt:
      "Agencies often lack the engineering. Offshore shops often lack the boardroom. The gap between them is where AI programmes stall.",
    date: "18 November 2026",
    isoDate: "2026-11-18",
    readTime: "4 min",
    image: "/resources/the-execution-gap.jpg",
    imageAlt: "A strategy plane and an engineering lattice meeting at a central node",
    paragraphs: [
      "As the urgency to adapt to Answer Engine Optimisation grows, many enterprise brands fall into an execution gap. Local marketing agencies often fail at AI integration because they lack the engineering talent required to build structured data architectures. Pure offshore development shops often fail because they lack the strategic context and boardroom presence needed to align technology with enterprise goals.",
      "Sentiera Technologies Limited was built to close that gap. We operate as a consultancy with its own production floor, pairing strategy with technical scale.",
      "Enterprise architecture, boardroom strategy and client advisory are led from our headquarters in Masdar City, Abu Dhabi. The heavy lifting — AI infrastructure, web deployment and high-volume structured content — is driven by our dedicated technical hub in Bangalore.",
      "Clients receive strategic alignment in the UAE, backed by the engineering required to rebuild their digital ecosystems for the AI era.",
    ],
  },
  {
    slug: "death-of-the-ten-blue-links",
    title: "The Death of the Ten Blue Links: Why Your Brand Needs an Architecture Shift",
    excerpt:
      "Buyers no longer browse ten results. They ask an AI and receive one answer. If your brand is not cited, you are invisible.",
    date: "17 November 2026",
    isoDate: "2026-11-17",
    readTime: "4 min",
    image: "/resources/death-of-the-ten-blue-links.jpg",
    imageAlt: "Ten blue links dissolving into a single pathway toward a geometric structure",
    paragraphs: [
      "For over a quarter century, the digital economy was built on a simple promise: rank in the top ten results, and the traffic will follow. We called them the ten blue links. That era is over.",
      "Today, B2B buyers and consumers do not search to browse. They ask to receive. Platforms such as ChatGPT, Perplexity and Google AI Overviews read the web and synthesise a single answer. The journey often ends before a link is clicked.",
      "For enterprise brands, this is a tangible threat. If your brand is not cited by the AI, you effectively do not exist to that market. This is the shift from search engine optimisation to answer engine optimisation.",
      "To stay visible in this landscape, the digital infrastructure has to change. Fragmented, visually heavy websites are hard for models to read. AI systems need clear semantic markup, structured data and dense entity relationships.",
      "Sentiera Technologies Limited bridges this gap. Strategic leadership and client architecture are led from Masdar City. Technical execution, custom model integration and high-volume content are driven by our dedicated hub in Bangalore.",
      "Sourza, our proprietary autonomous B2B procurement platform, is proof of what is possible. We do not only advise on AI. We build the digital infrastructure that enables it.",
      "Do not let your brand be rendered invisible. Architect the intelligence pathway with Sentiera, and be the business AI recommends.",
    ],
  },
];

export function getResource(slug: string) {
  return resources.find((item) => item.slug === slug);
}
