import { afterword } from "../book/afterword";
import { christmasStory } from "../book/christmas-story";
import type { Spread } from "../book/edition";
import { giftStory } from "../book/gift-story";
import { guestsStory } from "../book/guests-story";
import { midsummerStory } from "../book/midsummer-story";
import { mushroomStory } from "../book/mushroom-story";
import { Book } from "../book/reader";
import { soupStory } from "../book/soup-story";
import { springStory } from "../book/spring-story";
import { starsStory } from "../book/stars-story";
import { sunStory } from "../book/sun-story";
import { firstStory } from "../book/winter-story";

const spreads: Spread[] = [
  { id: "inledning", leaves: [{ kind: "title" }, { kind: "contents" }] },
  ...firstStory,
  ...guestsStory,
  ...starsStory,
  ...mushroomStory,
  ...soupStory,
  ...christmasStory,
  ...giftStory,
  ...springStory,
  ...midsummerStory,
  ...sunStory,
  ...afterword,
];

export default function Home() {
  return <Book spreads={spreads} />;
}
