export interface Faq { q: string; a: string }
export interface ServiceContent {
  slug: string;
  name: string;
  title: string;
  lede: string;
  card: string;
  photos: [string, string, string];
  whatIs: { title: string; text: string[] };
  right: { title: string; text: string; listA: { title: string; items: string[] }; listB: { title: string; items: string[] } };
  benefits: { title: string; text: string }[];
  steps: { title: string; text: string; items: { title: string; text: string }[] };
  faqs: Faq[];
  note: string;
}

const p = (slug: string): [string, string, string] => [`/images/pages/${slug}-1.jpg`, `/images/pages/${slug}-2.jpg`, `/images/pages/${slug}-3.jpg`];

export const services: ServiceContent[] = [
  {
    slug: 'heartburn',
    name: 'Heartburn',
    title: 'Expert heartburn treatment in Chicago',
    lede: 'Dr. Darrien Gaston, MD, FACP, FACG, finds the real cause of your heartburn and acid reflux, then builds a plan that brings lasting relief.',
    card: 'Relief from acid reflux and lasting comfort after meals.',
    photos: p('heartburn'),
    whatIs: {
      title: 'What is heartburn?',
      text: [
        'Heartburn is a burning feeling in the chest, behind the breastbone. It happens when stomach acid washes up and irritates the lining of the esophagus, the tube that carries food to your stomach.',
        'A small muscle ring called the lower esophageal sphincter (LES) normally keeps acid down. When it weakens or relaxes too often, acid escapes. Having this often is called acid reflux, and when it becomes a regular problem it may be GERD (gastroesophageal reflux disease).',
        'Common things that make it worse include extra weight, pregnancy, constipation, smoking, large late meals, and trigger foods and drinks such as tomatoes, citrus, garlic, onions, alcohol and coffee.',
      ],
    },
    right: {
      title: 'When heartburn needs a specialist',
      text: 'Occasional heartburn is common. If it keeps coming back, wakes you at night or does not settle with over-the-counter medicine, it is time to have it checked, because long-term acid damage can cause real problems.',
      listA: { title: 'Problems that can follow untreated reflux', items: ['Ulcers and irritation of the esophagus', 'A chronic cough or laryngitis', 'Narrowing of the esophagus', 'Barrett’s esophagus', 'A higher risk of esophageal cancer'] },
      listB: { title: 'Signs to book a visit', items: ['Heartburn more than twice a week', 'Trouble or pain when swallowing', 'A sour taste or regurgitation', 'Hoarseness or a dry cough', 'Unplanned weight loss'] },
    },
    benefits: [
      { title: 'Find the cause', text: 'We look beyond the symptom, so treatment fits the reason your acid is escaping.' },
      { title: 'A plan made for you', text: 'Food, habits and medicine are matched to your life, not a one-size-fits-all list.' },
      { title: 'Protect your esophagus', text: 'Early care helps prevent damage such as Barrett’s esophagus.' },
      { title: 'Feel better at night', text: 'Better sleep and comfortable meals, without constant antacids.' },
    ],
    steps: {
      title: 'How heartburn is treated',
      text: 'Most people improve with simple changes and the right medicine. We start gently and go further only when needed.',
      items: [
        { title: 'Review your triggers', text: 'We look at your meals, medicines and habits. Common triggers include tomatoes, citrus, garlic, onions, alcohol and coffee.' },
        { title: 'Everyday changes', text: 'Quit smoking, keep a healthy weight, eat at least two to three hours before bed, and sleep with your head raised.' },
        { title: 'Medicine when it helps', text: 'We choose acid-lowering medicine for your needs and review how it is working.' },
        { title: 'A closer look if needed', text: 'If symptoms persist, an upper endoscopy lets us see the esophagus and stomach directly.' },
      ],
    },
    faqs: [
      { q: 'What is the difference between heartburn and acid reflux?', a: 'Heartburn is the burning feeling. Acid reflux is the backward flow of acid that causes it. If reflux happens often, it may be GERD.' },
      { q: 'Can heartburn be a heart problem?', a: 'It can feel similar. If you have chest pain with shortness of breath, sweating or pain spreading to your arm or jaw, call 911.' },
      { q: 'Do I need to give up all my favorite foods?', a: 'Usually not. We help you find your own triggers, so you only cut back on what really bothers you.' },
      { q: 'Will I need surgery?', a: 'Most patients do not. Lifestyle changes and medicine work for many people, and we discuss other options if they are not enough.' },
    ],
    note: 'Chest pain can have many causes. If you think you may be having a heart attack, call 911 right away.',
  },
  {
    slug: 'aspire-weight-loss',
    name: 'Aspire Weight Loss',
    title: 'Aspire weight loss care in Chicago',
    lede: 'A supervised, non-surgical weight loss program with Dr. Gaston, built around your goals, your health and long-term support.',
    card: 'A safe, non-surgical way to lose weight.',
    photos: p('aspire-weight-loss'),
    whatIs: {
      title: 'What is the AspireAssist approach?',
      text: [
        'AspireAssist is a non-surgical weight loss method in which a small, thin tube is placed in the stomach during a short outpatient endoscopic procedure. After meals, a portion of the food is drained, which helps with portion control.',
        'It is not a quick fix. It works best together with slower eating, careful chewing, smaller meals and regular follow-up visits. Our team coaches you through each step.',
        'Availability of specific devices can change. Call our office to ask which non-surgical weight loss options are available for you today.',
      ],
    },
    right: {
      title: 'Is this right for you?',
      text: 'Weight loss programs work best for people who are ready to make lasting changes. We review your health, your history and your goals together before we recommend anything.',
      listA: { title: 'Often considered when', items: ['Diet and exercise alone have not worked', 'You have a higher body mass index (BMI)', 'You want to avoid major surgery', 'You are ready for regular follow-up', 'You have weight-related health problems'] },
      listB: { title: 'Why weight matters for health', items: ['Type 2 diabetes', 'High blood pressure', 'Heart disease', 'Joint pain', 'Sleep apnea'] },
    },
    benefits: [
      { title: 'Non-surgical', text: 'A short outpatient procedure, with no large incisions.' },
      { title: 'Supervised care', text: 'Regular visits to track progress and adjust your plan.' },
      { title: 'Healthy habits', text: 'Eating coaching helps new habits stick for the long run.' },
      { title: 'Real support', text: 'A team that treats obesity as a medical condition, with kindness.' },
    ],
    steps: {
      title: 'What to expect',
      text: 'The process is gradual and guided. Most patients are surprised how clear and supported it feels.',
      items: [
        { title: 'Consultation', text: 'We talk about your history, goals and health, and decide whether this approach fits.' },
        { title: 'The procedure', text: 'A short, quick endoscopic procedure is done as an outpatient. Our team explains everything first.' },
        { title: 'Learning the routine', text: 'We teach you how to eat slowly, chew well and use the system safely.' },
        { title: 'Ongoing follow-up', text: 'Regular visits help us check progress, support your habits and keep you safe.' },
      ],
    },
    faqs: [
      { q: 'How long does the procedure take?', a: 'The placement is a short outpatient procedure. We will give you exact timing at your consultation.' },
      { q: 'Do I need to change how I live?', a: 'Yes. Slower eating, smaller meals and healthy choices are part of the program, and we help you with each of them.' },
      { q: 'Is it safe?', a: 'Every procedure has risks. We explain them clearly, and we only recommend what is right for you.' },
      { q: 'Can I see results from other patients?', a: 'Yes. See our weight loss success stories, and remember that results vary from person to person.' },
    ],
    note: 'Results vary. Ask our office about current availability and whether this option suits your health.',
  },
  {
    slug: 'orbera-weight-loss',
    name: 'Orbera Weight Loss',
    title: 'Non-surgical Orbera weight loss in Chicago',
    lede: 'The Orbera gastric balloon helps you feel full sooner and eat less, with no surgery and no incisions, guided by Dr. Gaston.',
    card: 'Balloon-assisted weight loss for long-term results.',
    photos: p('orbera-weight-loss'),
    whatIs: {
      title: 'What is Orbera?',
      text: [
        'Orbera is a soft, smooth balloon placed in the stomach through the mouth during an endoscopy. It is then filled with saline so it takes up space and helps you feel full on smaller portions.',
        'The balloon stays in place for about six months, while you work with our team on eating habits, activity and mindset. The aim is to learn habits that last after the balloon is removed.',
        'Because there is no cutting, most people go home the same day.',
      ],
    },
    right: {
      title: 'Why consider Orbera?',
      text: 'Excess weight raises the risk of many serious conditions. A balloon can be a useful middle step for people who need more help than diet alone but want to avoid surgery.',
      listA: { title: 'Weight can raise the risk of', items: ['Stroke', 'Heart disease', 'Type 2 diabetes', 'High blood pressure', 'Joint pain and sleep apnea'] },
      listB: { title: 'Good candidates often', items: ['Have tried diet and exercise', 'Want a non-surgical option', 'Are ready for coaching and follow-up', 'Have a BMI in the range we discuss at your visit', 'Understand it is temporary and needs habit change'] },
    },
    benefits: [
      { title: 'No surgery', text: 'Placed through the mouth, with no incisions.' },
      { title: 'Feel full sooner', text: 'The balloon helps you eat smaller portions with less effort.' },
      { title: 'Reversible', text: 'It is removed in a short endoscopic procedure at the end of treatment.' },
      { title: 'Guided habits', text: 'Coaching helps you keep your results after the balloon is out.' },
    ],
    steps: {
      title: 'Your Orbera journey',
      text: 'From the first visit to follow-up, you are supported at every stage.',
      items: [
        { title: 'Consult and check', text: 'We review your health and confirm that Orbera is a safe fit.' },
        { title: 'Placement', text: 'The balloon is placed in a short, sedated outpatient procedure.' },
        { title: 'Adjust and learn', text: 'The first days can bring cramps or nausea. We help you through them and begin your eating plan.' },
        { title: 'Follow-up and removal', text: 'We see you regularly. After about six months, the balloon is removed and we plan how to keep going.' },
      ],
    },
    faqs: [
      { q: 'Is the balloon permanent?', a: 'No. It is temporary and is removed after about six months.' },
      { q: 'Will it hurt?', a: 'You are sedated for the procedure. Some people feel nausea or cramping in the first days, and we help you manage it.' },
      { q: 'How much weight can I expect to lose?', a: 'It differs for everyone. Our patient stories show what is possible, but results vary.' },
      { q: 'Is Orbera covered by insurance?', a: 'Coverage differs between plans. Call us and we can help you find out.' },
    ],
    note: 'Results vary. Orbera is not right for everyone, and we explain all risks before you decide.',
  },
  {
    slug: 'hemorrhoid-care',
    name: 'Hemorrhoid Care',
    title: 'Gentle hemorrhoid care in Chicago',
    lede: 'Hemorrhoids are common and treatable. Dr. Gaston offers private, caring treatment that gets you back to comfort.',
    card: 'Gentle treatment for comfort and healing.',
    photos: p('hemorrhoid-care'),
    whatIs: {
      title: 'What are hemorrhoids?',
      text: [
        'Hemorrhoids are swollen veins in the lower rectum and around the anus. They can be inside the body or under the skin outside, and they can cause itching, pain, swelling and bleeding.',
        'They often form when there is extra pressure in the area. Straining during bowel movements, long periods on the toilet, constipation, diarrhea, pregnancy, heavy lifting and a low-fiber diet are common causes.',
        'Many people feel embarrassed, but hemorrhoids are very common, and most can be treated easily.',
      ],
    },
    right: {
      title: 'When to get checked',
      text: 'Rectal bleeding should always be looked at, even if you think it is hemorrhoids, because other conditions can look the same.',
      listA: { title: 'Common symptoms', items: ['Bright red blood on tissue or in the toilet', 'Itching or irritation', 'Pain or discomfort when sitting', 'A lump near the anus', 'Swelling around the area'] },
      listB: { title: 'Common causes', items: ['Straining or long toilet time', 'Chronic constipation or diarrhea', 'Low-fiber diet', 'Pregnancy', 'Heavy lifting'] },
    },
    benefits: [
      { title: 'Private and kind', text: 'A calm, respectful visit with no judgment.' },
      { title: 'Rule out other causes', text: 'We make sure bleeding is not something more serious.' },
      { title: 'Fast comfort', text: 'Simple steps and treatment can ease symptoms quickly.' },
      { title: 'Prevent a return', text: 'Habits and diet that lower the chance of coming back.' },
    ],
    steps: {
      title: 'How hemorrhoids are treated',
      text: 'Most cases improve with simple care. If not, there are in-office options.',
      items: [
        { title: 'Eat more fiber, drink more water', text: 'Softer stools mean less straining. We help you plan this.' },
        { title: 'Comfort care', text: 'Warm baths, gentle cleaning and the right creams can ease pain and itching.' },
        { title: 'Medical treatment', text: 'For hemorrhoids that do not settle, we discuss in-office treatments that shrink them.' },
        { title: 'Check the rest of the colon', text: 'When needed, a colonoscopy makes sure nothing else is causing symptoms.' },
      ],
    },
    faqs: [
      { q: 'Are hemorrhoids dangerous?', a: 'Usually not, but they can be uncomfortable. Bleeding should still be checked.' },
      { q: 'Will they go away on their own?', a: 'Mild ones often do with fiber, water and good habits. Ongoing ones need care.' },
      { q: 'Can I prevent them?', a: 'Yes. Fiber, water, not straining and not sitting long on the toilet all help.' },
      { q: 'Is the exam painful?', a: 'We make the exam as gentle and quick as possible, and we explain each step.' },
    ],
    note: 'Heavy bleeding, dizziness or severe pain needs urgent care. Call 911 or go to the nearest emergency room.',
  },
  {
    slug: 'hepatitis-treatment',
    name: 'Hepatitis Treatment',
    title: 'Hepatitis diagnosis and care in Chicago',
    lede: 'Hepatitis affects the liver and needs timely care. Dr. Gaston offers clear testing, treatment and long-term monitoring.',
    card: 'Advanced care to manage liver disease.',
    photos: p('hepatitis-treatment'),
    whatIs: {
      title: 'What is hepatitis?',
      text: [
        'Hepatitis means inflammation of the liver. The liver cleans your blood, helps digest food and stores energy, so when it is inflamed, your whole body can feel it.',
        'There are three common viral types. Hepatitis A usually comes from contaminated food or water. Hepatitis B and C spread through blood and body fluids. Other causes include alcohol, some medicines and autoimmune disease.',
        'Many people have no symptoms for a long time, which is why testing matters.',
      ],
    },
    right: {
      title: 'Know the signs',
      text: 'If you have symptoms, or you are at higher risk, a simple blood test can show whether the liver is affected.',
      listA: { title: 'Symptoms of hepatitis', items: ['Nausea', 'Stomach pain', 'Loss of appetite', 'Fatigue', 'Low-grade fever', 'Yellowing of the skin and eyes'] },
      listB: { title: 'Consider testing if you', items: ['Have not been tested before', 'Were born between 1945 and 1965', 'Have a family history of liver disease', 'Have had a blood transfusion or unsafe injection', 'Have unexplained tiredness'] },
    },
    benefits: [
      { title: 'Clear answers', text: 'Blood tests and imaging show what type you have and how the liver is doing.' },
      { title: 'Modern treatment', text: 'Medicines today can control hepatitis B and often cure hepatitis C.' },
      { title: 'Protect your liver', text: 'Early care helps prevent scarring and long-term damage.' },
      { title: 'Ongoing monitoring', text: 'Regular checks keep your plan on track over time.' },
    ],
    steps: {
      title: 'How hepatitis is treated',
      text: 'Treatment depends on the type and on how far the liver has been affected.',
      items: [
        { title: 'Testing', text: 'Blood tests identify the virus, how active it is and how well the liver is working.' },
        { title: 'A plan for your type', text: 'Hepatitis A often settles with rest and fluids. Types B and C may need antiviral medicine.' },
        { title: 'Lifestyle support', text: 'We talk about alcohol, medicines and vaccines that protect your liver.' },
        { title: 'Follow-up', text: 'Regular visits and tests check that treatment is working.' },
      ],
    },
    faqs: [
      { q: 'Is hepatitis contagious?', a: 'Some types are. We explain how each spreads and how to protect your family.' },
      { q: 'Can hepatitis be cured?', a: 'Hepatitis A usually clears on its own and hepatitis C can often be cured with medicine. Hepatitis B is usually managed long term.' },
      { q: 'Is there a vaccine?', a: 'Yes, for hepatitis A and B. Ask us whether you need it.' },
      { q: 'Should I stop drinking alcohol?', a: 'With liver disease, alcohol can do more harm. We give advice that fits your situation.' },
    ],
    note: 'Yellow skin or eyes with severe pain, confusion or vomiting blood needs emergency care. Call 911.',
  },
  {
    slug: 'ibs-management',
    name: 'IBS Management',
    title: 'Personal care for IBS relief in Chicago',
    lede: 'Irritable bowel syndrome is real and manageable. Dr. Gaston builds a plan around your triggers, your symptoms and your daily life.',
    card: 'Personal plans to ease digestive discomfort.',
    photos: p('ibs-management'),
    whatIs: {
      title: 'What is IBS?',
      text: [
        'Irritable bowel syndrome (IBS) is a common long-term condition of the gut. It causes cramping, bloating, gas, constipation, diarrhea or a mix of these, without damaging the bowel.',
        'The exact cause is not fully known. It can involve how the gut moves, how sensitive the nerves are, and the link between the gut and the brain.',
        'The symptoms can look like other conditions, so we first make sure nothing else is going on, then treat IBS directly.',
      ],
    },
    right: {
      title: 'Common triggers and symptoms',
      text: 'Many people find that certain things set off symptoms. Learning your own pattern is one of the most useful steps.',
      listA: { title: 'Symptoms', items: ['Constipation', 'Bloating', 'Gas', 'Diarrhea', 'Cramping'] },
      listB: { title: 'Common triggers', items: ['Certain foods', 'Stress', 'Hormonal changes', 'Infections or illness', 'Soda, alcohol and caffeine'] },
    },
    benefits: [
      { title: 'Rule out other causes', text: 'We make sure symptoms are not from something else, such as celiac disease or IBD.' },
      { title: 'Know your triggers', text: 'A clear food and lifestyle plan you can follow.' },
      { title: 'Treat the pattern', text: 'Medicine and habits matched to constipation, diarrhea or both.' },
      { title: 'Everyday comfort', text: 'Fewer flares, more confidence in work, travel and meals.' },
    ],
    steps: {
      title: 'How IBS is treated',
      text: 'There is no single fix, so we combine a few simple pieces.',
      items: [
        { title: 'Diet changes', text: 'Cut back on soda, alcohol, caffeine, sugary foods and deep-fried foods, and add fiber at the right pace.' },
        { title: 'Stress and sleep', text: 'Stress can trigger symptoms. Small routines for relaxing and rest can help a lot.' },
        { title: 'Medicine', text: 'We may suggest medicine for pain, constipation or diarrhea, depending on your pattern.' },
        { title: 'Check-ins', text: 'We review how you are doing and adjust the plan together.' },
      ],
    },
    faqs: [
      { q: 'Is IBS dangerous?', a: 'IBS does not damage the bowel or raise cancer risk, but it can affect your quality of life, so it deserves proper care.' },
      { q: 'Is it the same as IBD?', a: 'No. IBD (Crohn’s and ulcerative colitis) causes inflammation and damage. IBS does not.' },
      { q: 'Do I need a colonoscopy?', a: 'Not always. We decide after reviewing your symptoms, age and risk.' },
      { q: 'Will it go away?', a: 'It can come and go. With a good plan, most people get long stretches of comfort.' },
    ],
    note: 'Blood in the stool, unplanned weight loss or night-time symptoms need to be checked. Tell us about them.',
  },
  {
    slug: 'ulcerative-colitis-care',
    name: 'Ulcerative Colitis Care',
    title: 'Advanced ulcerative colitis care in Chicago',
    lede: 'Dr. Gaston helps you calm flares, protect your colon and get back to normal life with careful, long-term treatment.',
    card: 'Targeted care to control inflammation and symptoms.',
    photos: p('ulcerative-colitis-care'),
    whatIs: {
      title: 'What is ulcerative colitis?',
      text: [
        'Ulcerative colitis (UC) is a long-term inflammatory bowel disease. It causes inflammation and sores, called ulcers, in the lining of the colon and rectum.',
        'It usually comes in waves, with flare-ups followed by quiet periods called remission. The cause is not fully known. It is thought to involve the immune system, genes and the environment.',
        'With the right treatment, many people keep their symptoms under control for years.',
      ],
    },
    right: {
      title: 'Symptoms to watch for',
      text: 'Symptoms can start slowly and grow worse over time. See us early, because treatment works best before the disease spreads.',
      listA: { title: 'Common symptoms', items: ['Diarrhea', 'Blood or pus in the stool', 'Abdominal pain', 'Cramping', 'Rectal pain or bleeding', 'Fatigue and fever'] },
      listB: { title: 'Why early care matters', items: ['Calms inflammation sooner', 'Lowers the chance of complications', 'Helps you stay in remission', 'Protects your colon health', 'Supports energy and nutrition'] },
    },
    benefits: [
      { title: 'Precise diagnosis', text: 'Stool and blood tests, with colonoscopy where needed, confirm the diagnosis.' },
      { title: 'Control flares', text: 'Treatment aims at remission, so you have fewer bad days.' },
      { title: 'Long-term monitoring', text: 'Regular follow-up and colon checks keep you protected.' },
      { title: 'Whole-person care', text: 'Diet, stress, sleep and medicine are planned together.' },
    ],
    steps: {
      title: 'How ulcerative colitis is treated',
      text: 'Treatment depends on how active the disease is and which part of the colon is affected.',
      items: [
        { title: 'Confirm the diagnosis', text: 'We use lab tests and a colonoscopy to see the lining of the colon.' },
        { title: 'Medicine', text: 'Anti-inflammatory and immune-calming medicines reduce inflammation and prevent flares.' },
        { title: 'Everyday support', text: 'Nutrition and lifestyle advice that fits how your body reacts.' },
        { title: 'Surgery only when needed', text: 'A small number of people need surgery if medicine is not enough. We discuss it openly if that happens.' },
      ],
    },
    faqs: [
      { q: 'Is ulcerative colitis curable?', a: 'It is not cured by medicine, but it can be well controlled, and many people live full lives in remission.' },
      { q: 'What triggers a flare?', a: 'It varies. Stopping medicine, infections, some painkillers and stress are common triggers. We help you learn yours.' },
      { q: 'Will I need surgery?', a: 'Most people do not. We only discuss it if medicine does not control the disease.' },
      { q: 'How often do I need check-ups?', a: 'It depends on your disease. We set a schedule that includes regular colon checks.' },
    ],
    note: 'Severe pain, heavy bleeding, high fever or a swollen belly needs urgent care. Call 911 or go to the emergency room.',
  },
  {
    slug: 'crohns-disease-care',
    name: 'Crohn’s Disease Care',
    title: 'Expert Crohn’s disease care in Chicago',
    lede: 'Dr. Gaston offers careful diagnosis and steady management of Crohn’s disease, so you can plan your life and not your flares.',
    card: 'Complete care to support your digestive health.',
    photos: p('crohns-disease-care'),
    whatIs: {
      title: 'What is Crohn’s disease?',
      text: [
        'Crohn’s disease is a long-term inflammatory bowel disease. It can affect any part of the digestive tract, from the mouth to the anus, most often the end of the small intestine and the colon.',
        'The inflammation can go deep into the bowel wall. Symptoms may include pain, diarrhea, tiredness, weight loss and a loss of appetite, and they often come and go.',
        'The cause is not fully known. It involves the immune system, genes and the environment.',
      ],
    },
    right: {
      title: 'How Crohn’s disease is diagnosed',
      text: 'No single test is enough. We put together several pieces to be sure.',
      listA: { title: 'Common tests', items: ['Blood work', 'Antibody blood testing', 'Stool test for hidden blood', 'X-rays', 'CT scans', 'Colonoscopy'] },
      listB: { title: 'Common symptoms', items: ['Belly pain and cramping', 'Ongoing diarrhea', 'Fatigue', 'Weight loss', 'Reduced appetite'] },
    },
    benefits: [
      { title: 'Accurate diagnosis', text: 'We combine tests to tell Crohn’s apart from similar conditions.' },
      { title: 'Calm the inflammation', text: 'Medicine that helps you reach and keep remission.' },
      { title: 'Prevent complications', text: 'Early, steady care helps avoid narrowing and other problems.' },
      { title: 'Support for daily life', text: 'Nutrition, energy and stress are part of the plan.' },
    ],
    steps: {
      title: 'How Crohn’s disease is treated',
      text: 'Treatment is tailored to where the disease is and how active it is.',
      items: [
        { title: 'Start the right medicine', text: 'Anti-inflammatory, immune-calming and other medicines help control inflammation.' },
        { title: 'Support nutrition', text: 'We watch for low iron, vitamin levels and weight, and help you eat well.' },
        { title: 'Monitor regularly', text: 'Follow-up visits and tests check that treatment is working.' },
        { title: 'Surgery if needed', text: 'Some people need surgery for a blocked or damaged section of bowel. We explain this clearly if it comes up.' },
      ],
    },
    faqs: [
      { q: 'Will I need surgery for Crohn’s disease?', a: 'Many people never do. Surgery is only for complications that medicine cannot manage.' },
      { q: 'Can diet cure Crohn’s?', a: 'No, but diet can ease symptoms and support healing. We help you find what works for you.' },
      { q: 'Is Crohn’s hereditary?', a: 'Genes play a role, but most people with Crohn’s have no family history.' },
      { q: 'Can I live normally?', a: 'Yes. With steady care, most people work, travel and plan families.' },
    ],
    note: 'Severe pain, fever, vomiting or being unable to pass stool or gas needs urgent care. Call 911.',
  },
  {
    slug: 'colonoscopy',
    name: 'Colonoscopy',
    title: 'Preventive colonoscopy in Chicago',
    lede: 'A colonoscopy is one of the best ways to prevent colon cancer. Dr. Gaston makes it calm, comfortable and clear from start to finish.',
    card: 'Screening that finds problems early and prevents cancer.',
    photos: p('colonoscopy'),
    whatIs: {
      title: 'What is a colonoscopy?',
      text: [
        'A colonoscopy is a test in which a doctor uses a thin, flexible tube with a tiny camera to look at the lining of your colon and rectum.',
        'It can find polyps, small growths that can turn into cancer over time. During the same visit, we can often remove them, which helps prevent colon cancer before it starts.',
        'You are given sedation, so most patients feel little or nothing and remember almost none of it.',
      ],
    },
    right: {
      title: 'Why have a colonoscopy?',
      text: 'Screening usually starts at 45 for people at average risk, and earlier if you have a family history or symptoms. Ask us when you should start.',
      listA: { title: 'We recommend it for', items: ['Routine colon cancer screening', 'Rectal bleeding', 'Ongoing change in bowel habits', 'Unexplained iron deficiency', 'Family history of colon cancer or polyps'] },
      listB: { title: 'What a colonoscopy can find', items: ['Polyps', 'Early colon cancer', 'Inflammation from IBD', 'Bleeding sources', 'Diverticulosis'] },
    },
    benefits: [
      { title: 'Prevents cancer', text: 'Polyps can be removed before they become cancer.' },
      { title: 'Comfortable', text: 'Sedation and a gentle approach keep you at ease.' },
      { title: 'Clear answers', text: 'We explain your results the same day, in plain language.' },
      { title: 'Close to home', text: 'In-office care in Beverly, with a calm, familiar team.' },
    ],
    steps: {
      title: 'How to prepare',
      text: 'Good preparation is the most important step, because a clean colon lets us see clearly.',
      items: [
        { title: 'Diet before the test', text: 'The day before, you follow a clear-liquid diet. We give you a simple written guide.' },
        { title: 'Bowel prep', text: 'You drink a prescribed cleansing solution to empty the colon. Take it exactly as we explain.' },
        { title: 'Medicines', text: 'Tell us about blood thinners, diabetes medicine and supplements so we can adjust them safely.' },
        { title: 'After the procedure', text: 'You rest while the sedation wears off, and you need someone to take you home.' },
      ],
    },
    faqs: [
      { q: 'Does a colonoscopy hurt?', a: 'You are sedated, so most people feel very little. Mild bloating afterward is common and passes quickly.' },
      { q: 'How long does it take?', a: 'The test itself is usually 30 to 60 minutes, plus time to check in and recover.' },
      { q: 'How often do I need one?', a: 'If it is normal, every 10 years is common. If polyps are found, sooner. We give you a clear schedule.' },
      { q: 'Is the prep really that bad?', a: 'It is the part most people dislike, but it is short. We share tips to make it easier.' },
    ],
    note: 'Colonoscopy has small risks, such as bleeding or a tear in the colon. We explain them before your procedure.',
  },
  {
    slug: 'obalon',
    name: 'Obalon',
    title: 'Obalon non-surgical weight loss in Chicago',
    lede: 'Obalon is a swallowable balloon approach to weight loss, with no surgery and no endoscopy for placement, supported by Dr. Gaston.',
    card: 'A swallowable balloon approach to weight loss.',
    photos: p('obalon'),
    whatIs: {
      title: 'What is Obalon?',
      text: [
        'Obalon is a non-surgical weight loss system. A small balloon in a capsule is swallowed and then inflated in the stomach, where it takes up space and helps you feel full on less food.',
        'It does not need surgery or anesthesia for placement. It is used together with a supervised diet and lifestyle program.',
        'Availability of specific devices can change, so please call our office to ask what is available for you today.',
      ],
    },
    right: {
      title: 'Who is it for?',
      text: 'It is meant for adults who want help beyond diet and exercise and who are ready to change habits with our support.',
      listA: { title: 'A good candidate often', items: ['Has struggled to lose weight', 'Wants to avoid surgery', 'Is ready for regular visits', 'Understands the balloon is temporary', 'Is willing to change eating habits'] },
      listB: { title: 'What to expect', items: ['A short visit for placement', 'Mild nausea or cramps at first', 'A new eating plan', 'Regular follow-up', 'A removal visit at the end'] },
    },
    benefits: [
      { title: 'No surgery', text: 'A swallowed capsule instead of an operation.' },
      { title: 'Helps with portions', text: 'Feeling full sooner makes smaller meals easier.' },
      { title: 'Supervised', text: 'You are followed closely so we can adjust your plan.' },
      { title: 'Habit-focused', text: 'The goal is to build routines that last after treatment.' },
    ],
    steps: {
      title: 'Your Obalon steps',
      text: 'Simple, supervised steps from start to finish.',
      items: [
        { title: 'Consultation', text: 'We review your health and goals and decide together whether it fits.' },
        { title: 'Placement', text: 'You swallow the capsule and the balloon is inflated in the stomach.' },
        { title: 'Build habits', text: 'We guide your eating, portions and activity as you adjust.' },
        { title: 'Follow-up and removal', text: 'We check your progress, and the balloon is removed when treatment is complete.' },
      ],
    },
    faqs: [
      { q: 'Is Obalon a surgery?', a: 'No. It is a non-surgical option.' },
      { q: 'How long does it stay in?', a: 'It is temporary. We tell you the exact plan at your visit.' },
      { q: 'What are the side effects?', a: 'Some people feel nausea, cramps or bloating at first. We help you manage them.' },
      { q: 'Is it still available?', a: 'Device availability can change. Call our office and we will tell you what is available.' },
    ],
    note: 'Results vary. We explain risks and who is not a good fit before you decide.',
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
