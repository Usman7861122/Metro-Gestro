export type Article = {
  slug: string; title: string; tag: string; img: string; date: string; read: string;
  lede: string; sections: { h: string; p?: string[]; list?: string[] }[]; cta: string;
};

export const articles: Article[] = [
  {
    slug: 'chronic-constipation-and-abdominal-pain-specialist-chicago',
    title: 'Chronic constipation and belly pain: when to see a specialist in Chicago',
    tag: 'Digestive Health', img: '/images/stock/blog-constipation.jpg', date: 'December 2026', read: '5 min read',
    lede: 'Everyone gets constipated now and then. When it keeps coming back, or comes with belly pain, it is worth finding out why.',
    sections: [
      { h: 'What counts as chronic constipation?', p: ['Constipation is usually described as having fewer than three bowel movements a week, or stools that are hard, dry and difficult to pass. It is called chronic when it lasts for several weeks or keeps returning.', 'Many people also feel bloated, crampy or as if they have not fully emptied. That mix of constipation and belly pain is one of the most common reasons people visit a gastroenterologist.'] },
      { h: 'Common causes', list: ['Too little fiber or water in the daily diet', 'Low activity, travel or a change in routine', 'Medicines such as some pain relievers, iron supplements and antidepressants', 'Irritable bowel syndrome (IBS), where the gut is more sensitive than usual', 'Slow movement of the colon or problems with the pelvic floor muscles', 'Medical conditions such as an underactive thyroid or diabetes'] },
      { h: 'Things you can try at home', list: ['Add fiber slowly: fruit, vegetables, beans, oats and whole grains', 'Drink water through the day', 'Move every day, even a 20-minute walk helps', 'Go when you feel the urge, and give yourself unhurried time after breakfast', 'Ask your doctor before using laxatives for more than a short time'] },
      { h: 'Signs that mean it is time for a specialist', p: ['Please do not wait if you notice any of the following. They do not always mean something serious, but they should be checked.'], list: ['Blood in the stool, or black stools', 'Unplanned weight loss', 'Belly pain that is severe or keeps getting worse', 'A sudden, lasting change in bowel habits, especially after age 45', 'A family history of colon cancer or bowel disease', 'Constipation that does not improve with simple changes'] },
      { h: 'What a specialist does', p: ['Dr. Gaston will start by listening to your story and examining you. Depending on what he finds, he may suggest blood tests, a colonoscopy, or other tests to look for the cause. The goal is not just to treat symptoms, but to find out why they are happening and build a plan that fits your life.'] },
    ],
    cta: 'Ongoing constipation and belly pain are treatable. Book a visit and we will find the cause together.',
  },
  {
    slug: 'ulcerative-colitis-stomach-pain-relief-chicago',
    title: 'Ulcerative colitis belly pain: understanding and managing flares',
    tag: 'Colitis', img: '/images/stock/blog-colitis.jpg', date: 'December 2026', read: '5 min read',
    lede: 'Ulcerative colitis comes in waves. Learning what a flare feels like, and what helps, makes the hard days easier.',
    sections: [
      { h: 'What is ulcerative colitis?', p: ['Ulcerative colitis (UC) is a long-term condition in which the lining of the colon becomes inflamed and develops small sores. It is part of a group of conditions called inflammatory bowel disease.', 'People with UC go through periods of remission, when symptoms are quiet, and flares, when they come back.'] },
      { h: 'What a flare can feel like', list: ['Cramping belly pain, often on the lower left side', 'Urgent, frequent bowel movements', 'Blood or mucus in the stool', 'Feeling tired, or having a low fever', 'Loss of appetite or weight loss'] },
      { h: 'Ways to ease a flare', list: ['Take your prescribed medicines exactly as directed, even when you feel well', 'Keep a simple food and symptom diary to spot your own triggers', 'Eat smaller meals and choose foods that are gentle on your gut during a flare', 'Stay hydrated, especially if you have diarrhea', 'Rest, and find ways to manage stress, which can make symptoms feel worse', 'Do not start or stop medicines without speaking to your doctor'] },
      { h: 'When to call us', p: ['Contact the office early if you have more bleeding than usual, symptoms that last more than a few days, fever, or severe pain. Go to the emergency room for severe belly pain with a swollen belly, a high fever, or fainting.'] },
      { h: 'Staying ahead of UC', p: ['Treatment today is about more than calming a flare. It is about keeping you in remission, protecting your colon and checking it regularly. People who have had UC for several years need colonoscopies at regular intervals to look for early changes. Dr. Gaston will build a plan with you and adjust it as your needs change.'] },
    ],
    cta: 'You do not have to manage colitis alone. Book a visit to review your treatment and plan ahead.',
  },
  {
    slug: 'colonoscopy-prep-and-screening-near-blue-island-il',
    title: 'Colonoscopy prep and screening near Blue Island, IL',
    tag: 'Screening', img: '/images/stock/blog-colonoscopy.jpg', date: 'December 2026', read: '6 min read',
    lede: 'A colonoscopy is one of the best ways to prevent colon cancer. Knowing what to expect makes the day far easier.',
    sections: [
      { h: 'Why screening matters', p: ['Colon cancer often begins as a small polyp that causes no symptoms. A colonoscopy finds polyps and removes them during the same visit, which can stop cancer before it starts. Most people should begin screening at 45, and sooner if a close relative has had colon cancer or polyps.'] },
      { h: 'Your prep, step by step', list: ['A few days before: follow the low-fiber diet your office gives you, and ask about any medicines to adjust', 'The day before: switch to clear liquids only, such as broth, clear juice, water and gelatin without red or purple dye', 'That evening: drink the prep solution as directed. Chilling it and using a straw can help', 'The morning of: take the second dose of prep on schedule, then nothing by mouth until the test, as advised'] },
      { h: 'Tips to make prep easier', list: ['Stay near a bathroom and wear comfortable clothes', 'Use soft wipes and a barrier cream to protect your skin', 'Sip slowly, and take short breaks if you feel nauseous', 'Plan a ride home, because sedation makes it unsafe to drive'] },
      { h: 'What happens during the test', p: ['You will be given sedation and will be comfortable. The doctor guides a thin, flexible scope through your colon and looks at the lining on a screen. If a polyp is found, it can be removed painlessly. The test often takes about 30 minutes, and you will rest afterward before going home.'] },
      { h: 'Serving Blue Island and nearby communities', p: ['Our Beverly office welcomes patients from Blue Island, Evergreen Park, Oak Lawn, Chicago Ridge, Alsip, Mount Greenwood and across Cook County. If you would like to ask about prep or book a screening, call us or request an appointment online.'] },
    ],
    cta: 'Ready to schedule your screening? Request an appointment and our team will guide you through every step.',
  },
];

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
