// Georgian + English keyword-based sentiment analysis engine

const POSITIVE_WORDS_KA = [
  "კარგი", "გემრიელი", "საუკეთესო", "მადლობა", "კმაყოფილი", "შესანიშნავი",
  "მოგვეწონა", "მოხარულები", "ბედნიერი", "სასიამოვნო", "პოზიტიური",
  "ძალიან კარგი", "სწრაფი", "გულისხმიერი", "პროფესიონალური", "გირჩევ",
  "რეკომენდება", "მადლობელი", "ნდობა", "ხარისხი", "გვიყვარს", "მოგვეწონა",
  "გამარჯვება", "ბრწყინვალე", "მეგობრული", "მოლოდინს", "გაგვახარა",
  "გასაოცარი", "ნამდვილი", "გულითადი", "თბილი", "სიამოვნებით",
];

const POSITIVE_WORDS_EN = [
  "good", "great", "excellent", "amazing", "wonderful", "fantastic",
  "perfect", "love", "loved", "best", "awesome", "brilliant", "outstanding",
  "superb", "delicious", "happy", "satisfied", "recommend", "thank", "thanks",
  "friendly", "quick", "fast", "professional", "helpful", "quality",
  "pleased", "glad", "impressive", "exceptional",
];

const NEGATIVE_WORDS_KA = [
  "ცუდი", "საშინელი", "დააგვიანა", "არ მომეწონა", "ცივი", "ცუდი გამოცდილება",
  "ნელი", "პრობლემა", "გაბრაზებული", "იმედგაცრუებული", "შეუძლებელი",
  "ვერ", "ვერ შევძელი", "დაგვიანება", "ცუდი მომსახურება", "ჩავარდა",
  "მოიტყუა", "ძვირი", "გაფუჭდა", "ვერ ვაპატიებ", "კატასტროფა",
  "შეცდომა", "ვერ ვუსარგებლე", "ნაკლოვანება", "მძიმე", "სამარცხვინო",
  "ეს საშინელია", "გაიძვერა", "განაწყენება", "ვამბობ არა",
];

const NEGATIVE_WORDS_EN = [
  "bad", "terrible", "awful", "horrible", "poor", "worst", "hate", "hated",
  "disgusting", "disappointed", "disappointing", "slow", "delayed", "cold",
  "wrong", "broken", "failed", "never", "problem", "issue", "complaint",
  "rude", "unprofessional", "unacceptable", "waste", "scam", "fraud",
  "overpriced", "expensive", "useless", "annoyed", "angry", "frustrated",
];

export interface SentimentResult {
  sentiment: "positive" | "neutral" | "negative";
  sentimentLabel: string;
  confidence: number;
  keywords: string[];
}

export function analyzeSentiment(text: string): SentimentResult {
  const lower = text.toLowerCase();

  const foundPositive: string[] = [];
  const foundNegative: string[] = [];

  for (const word of [...POSITIVE_WORDS_KA, ...POSITIVE_WORDS_EN]) {
    if (lower.includes(word.toLowerCase())) {
      foundPositive.push(word);
    }
  }
  for (const word of [...NEGATIVE_WORDS_KA, ...NEGATIVE_WORDS_EN]) {
    if (lower.includes(word.toLowerCase())) {
      foundNegative.push(word);
    }
  }

  const posScore = foundPositive.length;
  const negScore = foundNegative.length;
  const total = posScore + negScore;

  let sentiment: "positive" | "neutral" | "negative";
  let confidence: number;

  if (total === 0) {
    sentiment = "neutral";
    confidence = 0.6;
  } else if (negScore > posScore) {
    sentiment = "negative";
    confidence = Math.min(0.95, 0.65 + (negScore / (total + 1)) * 0.35);
  } else if (posScore > negScore) {
    sentiment = "positive";
    confidence = Math.min(0.97, 0.65 + (posScore / (total + 1)) * 0.35);
  } else {
    sentiment = "neutral";
    confidence = 0.55;
  }

  const sentimentLabel =
    sentiment === "positive"
      ? "პოზიტიური 😍"
      : sentiment === "negative"
        ? "ნეგატიური 😡"
        : "ნეიტრალური 😐";

  const keywords = [...new Set([...foundPositive, ...foundNegative])].slice(0, 5);

  return { sentiment, sentimentLabel, confidence, keywords };
}

export function generateReply(
  sentiment: "positive" | "neutral" | "negative",
  tone: "diplomatic" | "empathetic" | "friendly"
): string {
  const replies: Record<string, Record<string, string>> = {
    positive: {
      diplomatic:
        "მოგესალმებით. გულწრფელი მადლობა გამოხატული დადებითი შეფასებისთვის. თქვენი კმაყოფილება ჩვენი გუნდის ყველაზე მნიშვნელოვანი მიზანია და გვიხარია, რომ მოლოდინები გაამართლა. ვიმედოვნებთ, კვლავ შეგვიარებთ.",
      empathetic:
        "ასეთი თბილი სიტყვებისთვის გმადლობთ! 😊 ჩვენი მთელი გუნდი ძალიან გაახარა თქვენმა კომენტარმა. ეს ჩვენთვის ძლიერი მოტივაციაა, რომ კიდევ უკეთ ვმუშაობდეთ. მოხარულები ვართ, კვლავ გელოდებით!",
      friendly:
        "გმადლობთ, ეს ნამდვილად გაგვახარა! 🎉 ასეთი კარგი კომენტარი ჩვენი მთელი გუნდის ენერგიას ზრდის. მალე ისევ შემოგვიარეთ, საუკეთესო მომსახურებით დაგხვდებით!",
    },
    neutral: {
      diplomatic:
        "მოგესალმებით. გმადლობთ გამოხმაურებისთვის. თქვენი შენიშვნები ჩვენთვის ძალიან მნიშვნელოვანია და გამოვიყენებთ სერვისის გასაუმჯობესებლად. გვაქვს განახლებები, რომელიც მალე ხელმისაწვდომი იქნება.",
      empathetic:
        "გმადლობთ, რომ დრო დაუთმეთ გამოხმაურებას. თქვენი სიტყვები ყოველთვის სასარგებლოა ჩვენი სერვისის განვითარებისთვის. თუ რაიმე კონკრეტული გაუმჯობესება გაქვთ სახეში, სიამოვნებით მოვისმენთ.",
      friendly:
        "მადლობა კომენტარისთვის! 🙂 ყოველთვის ვეცდებით, რომ ჩვენი სერვისი კიდევ უფრო კარგი გავხადოთ. თუ რაიმე შეგვატყობინებთ, სიამოვნებით გაგიგებთ!",
    },
    negative: {
      diplomatic:
        "მოგესალმებით. გულწრფელ ბოდიშს გიხდით ამ უსიამოვნო გამოცდილების გამო. ჩვენთვის თითოეული მომხმარებლის კმაყოფილება უაღრესად მნიშვნელოვანია. ხარვეზის სრულად გამოსასწორებლად, გთხოვთ, პირად შეტყობინებაში მოგვწეროთ.",
      empathetic:
        "ძალიან ბოდიში ამ გამოცდილებისთვის. 🙏 კარგად ვხვდებით, რამდენად იმედგაცრუებული ხართ, და ეს ჩვენი შეცდომაა. გთხოვთ, დაგვიკავშირდეთ პირადად, რომ ეს სიტუაცია სრულად გამოვასწოროთ და შეგთავაზოთ სათანადო კომპენსაცია.",
      friendly:
        "ვწუხვარ ამ გამოცდილებაზე! 😔 ეს ნამდვილად ჩვენი სტანდარტი არ არის. გთხოვთ, მოგვწეროთ პირდაპირ და ყველაფერს გამოვასწორებთ — დავრწმუნდებით, რომ შემდეგ ვიზიტზე ყველაფერი შეესაბამება მოლოდინს!",
    },
  };

  return replies[sentiment][tone];
}
