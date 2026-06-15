export interface WritingTemplate {
  type: string;
  format: string;
  marks: number;
  tips?: string[];
}

export const WRITING_TEMPLATES: Record<string, WritingTemplate[]> = {
  english: [
    {
      type: "Formal Letter",
      marks: 5,
      tips: ["Always include the date", "Use 'Respected Sir/Madam'", "End with 'Yours faithfully'", "Mention subject clearly"],
      format: `[Your Address]
Date: __/__/____

The [Designation],
[Institution Name],
[Address]

Sub: [Subject of the letter]

Respected Sir/Madam,

[Opening paragraph — state the purpose clearly in 2-3 sentences]

[Body — explain your concern/request in detail with relevant facts]

[Closing paragraph — state your request/expectation politely]

Yours faithfully,
[Your Name]
[Class & Roll No.]`
    },
    {
      type: "Notice",
      marks: 5,
      tips: ["Title in CAPITALS", "Include Who, What, When, Where", "Keep it brief and clear", "Sign with name and designation"],
      format: `[SCHOOL NAME]
NOTICE
Date: __/__/____

[TITLE IN CAPITAL LETTERS]

[Opening — what the notice is about]

[Details — Date, Time, Venue, Who should attend, What to bring]

[Any special instructions]

For further information contact: ___

[Your Name]
[Designation]`
    },
    {
      type: "Essay Structure",
      marks: 8,
      tips: ["Write approx 200 words", "Use 4-5 paragraphs", "Start with a hook", "Each para = one main point", "Conclude with a strong statement"],
      format: `Title: ___

Paragraph 1 — Introduction
[Hook sentence + brief introduction + thesis statement]

Paragraph 2 — Main Point 1
[Point + explanation + example/evidence]

Paragraph 3 — Main Point 2
[Point + explanation + example/evidence]

Paragraph 4 — Main Point 3 / Counter-argument
[Address the other side + your stand]

Paragraph 5 — Conclusion
[Restate thesis in new words + final thought/call to action]

[Word count: approximately 200 words]`
    },
    {
      type: "Report Writing",
      marks: 5,
      tips: ["Always write 'Report on:' at the top", "Use past tense", "Be factual and precise", "Include all 5 Ws: Who, What, When, Where, Why"],
      format: `Report on: ___
Date: __/__/____
Venue: ___
Reported by: ___

Introduction:
[What event, When it was held, Where, Who organised it]

Activities:
[Describe what happened in chronological order]

Conclusion / Impact:
[Key takeaways, results, outcomes, closing note]`
    },
    {
      type: "Dialogue Writing",
      marks: 5,
      tips: ["Use proper punctuation for each speaker", "8-10 exchanges minimum", "Natural, conversational language", "Both speakers should contribute meaningfully"],
      format: `[Name A]: [Opening statement / question]
[Name B]: [Response]
[Name A]: [Follow-up]
[Name B]: [Answer with some detail]
[Name A]: [Another point or question]
[Name B]: [Longer response if needed]
[Name A]: [Reaction or further inquiry]
[Name B]: [Response]
[Name A]: [Wrapping up]
[Name B]: [Farewell or conclusion]`
    },
  ],
  hindi: [
    {
      type: "औपचारिक पत्र",
      marks: 8,
      tips: ["विषय स्पष्ट लिखें", "महोदय/महोदया से शुरू करें", "तीन अनुच्छेद बनाएं", "'आपका आज्ञाकारी शिष्य' से अंत करें"],
      format: `प्रेषक का पता
तिथि: __/__/____

सेवा में,
[पदनाम]
[संस्था का नाम]
[पता]

विषय: [पत्र का विषय]

महोदय/महोदया,

[पहला अनुच्छेद — पत्र का उद्देश्य स्पष्ट करें]

[दूसरा अनुच्छेद — विस्तार से समस्या/अनुरोध बताएं]

[तीसरा अनुच्छेद — निवेदन और धन्यवाद]

आपका आज्ञाकारी शिष्य,
[नाम]
[कक्षा और क्रमांक]`
    },
    {
      type: "निबंध संरचना",
      marks: 8,
      tips: ["लगभग 200 शब्द लिखें", "प्रस्तावना, मुख्य भाग और उपसंहार जरूरी हैं", "उपयुक्त उद्धरण या कहावत जोड़ें"],
      format: `शीर्षक: ___

प्रस्तावना: [विषय का परिचय, संक्षिप्त भूमिका]

मुख्य भाग:
1. [पहला मुद्दा — विस्तार से]
2. [दूसरा मुद्दा — उदाहरण सहित]
3. [तीसरा मुद्दा — सामाजिक/व्यावहारिक पहलू]

उपसंहार: [निष्कर्ष और संदेश]

[लगभग 200 शब्द]`
    },
    {
      type: "संवाद लेखन",
      marks: 4,
      tips: ["दो पात्रों के नाम स्पष्ट लिखें", "8-10 आदान-प्रदान", "सहज भाषा प्रयोग करें"],
      format: `[नाम अ]: [प्रारंभिक वक्तव्य]
[नाम ब]: [उत्तर]
[नाम अ]: [आगे की बात]
[नाम ब]: [विस्तार]
[नाम अ]: [प्रश्न या टिप्पणी]
[नाम ब]: [उत्तर]
[नाम अ]: [समापन]
[नाम ब]: [विदाई]`
    },
  ],
  marathi: [
    {
      type: "औपचारिक पत्र",
      marks: 8,
      tips: ["विषय स्पष्ट लिहा", "महोदय/महोदया ने सुरुवात करा", "तीन परिच्छेद असावेत", "'आपला आज्ञाधारक विद्यार्थी' ने संपवा"],
      format: `प्रेषकाचा पत्ता
दिनांक: __/__/____

सेवेसी,
[पदनाम]
[संस्थेचे नाव]
[पत्ता]

विषय: [पत्राचा विषय]

महोदय/महोदया,

[पहिला परिच्छेद — पत्राचा उद्देश स्पष्ट करा]

[दुसरा परिच्छेद — विस्ताराने समस्या/विनंती सांगा]

[तिसरा परिच्छेद — विनंती आणि आभार]

आपला आज्ञाधारक विद्यार्थी,
[नाव]
[वर्ग आणि क्रमांक]`
    },
    {
      type: "निबंधलेखन",
      marks: 8,
      tips: ["सुमारे 200 शब्द लिहा", "प्रस्तावना, मुख्य भाग, उपसंहार हवे", "योग्य म्हणी किंवा उद्धरण वापरा"],
      format: `शीर्षक: ___

प्रस्तावना: [विषयाची ओळख, थोडक्यात परिचय]

मुख्य भाग:
1. [पहला मुद्दा — विस्ताराने]
2. [दुसरा मुद्दा — उदाहरणासह]
3. [तिसरा मुद्दा — सामाजिक/व्यावहारिक पैलू]

उपसंहार: [निष्कर्ष आणि संदेश]

[सुमारे 200 शब्द]`
    },
  ],
  urdu: [
    {
      type: "رسمی خط",
      marks: 8,
      tips: ["موضوع واضح لکھیں", "'جناب / محترمہ' سے شروع کریں", "تین پیراگراف بنائیں", "'آپ کا فرمانبردار طالب علم' سے ختم کریں"],
      format: `بھیجنے والے کا پتہ
تاریخ: ____

خدمت میں،
[عہدہ]
[ادارے کا نام]
[پتہ]

موضوع: [خط کا موضوع]

جناب / محترمہ،

[پہلا پیراگراف — خط کا مقصد واضح کریں]

[دوسرا پیراگراف — تفصیل سے مسئلہ یا درخواست بیان کریں]

[تیسرا پیراگراف — درخواست اور شکریہ]

آپ کا فرمانبردار طالب علم،
[نام]
[جماعت اور نمبر]`
    },
  ],
};
