export const profile = {
  name: 'Divyansh Sharma',
  shortName: 'Divyansh',
  headline: 'Data Science · Applied AI · Full-Stack Development',
  role: 'MCA candidate at NIT Patna',
  intro: 'I turn data and ideas into useful software.',
  summary: 'I work across machine learning, computer vision and natural language processing, and I enjoy taking ideas beyond a notebook into clear, usable applications.',
  location: 'Patna, India',
  education: 'Master of Computer Applications',
  institution: 'National Institute of Technology, Patna',
  cgpa: '9.41 / 10.0',
  cgpaNote: '4th semester · Resume lists completion in June 2027',
  email: 'divyansh.mca24@nitp.ac.in',
  github: 'https://github.com/DivyanshSharmaji',
  githubHandle: 'DivyanshSharmaji',
  linkedin: 'https://www.linkedin.com/in/divyanshsharma17',
  resume: '/downloads/Divyansh-Sharma-Resume.pdf',
  availability: 'MCA candidate · NIT Patna'
};

export const projects = [
  {
    id: 'media-mark',
    title: 'MEDIA MARK',
    subtitle: 'Secure multimedia watermarking with Vision Transformers',
    category: 'Computer Vision',
    date: 'October 2026',
    kind: 'Resume project',
    featured: true,
    repoUrl: null,
    repoNote: 'Repository link was not identifiable from the public profile snapshot.',
    short: 'A multimedia copyright-protection workflow that embeds text information into images and aims to recover and verify it later.',
    problem: 'Digital images are easy to copy and redistribute. This project explores how ownership information can travel with an image without being displayed as a visible label.',
    approach: [
      'A Transformer Encoder converts the watermark text into contextual representations.',
      'A Vision Transformer (ViT) Embedder incorporates the text representation into an image.',
      'A ViT Extractor and Transformer Decoder are used for text recovery and matching.',
      'CLIP embeddings with an FCNN are used for a classification component.'
    ],
    details: 'The resume also lists AES-CTR and Word2Vec among the tools. The exact encryption placement, classification labels and robustness results are not specified in the resume, so they are not presented as measured outcomes here.',
    stack: ['Python', 'PyTorch', 'Transformers', 'ViT', 'CLIP', 'AES-CTR', 'Word2Vec'],
    accent: 'lime',
    visual: 'watermark',
    metrics: []
  },
  {
    id: 'elearning-recommender',
    title: 'E-Learning Content Recommendation',
    subtitle: 'Find courses that match what you want to learn',
    category: 'Machine Learning',
    date: 'April 2026',
    kind: 'Resume + GitHub',
    featured: true,
    repoUrl: 'https://github.com/DivyanshSharmaji/E-Learning-Content-Recommendation-System',
    short: 'A course recommender using text similarity, query expansion and user feedback to make search results more relevant.',
    problem: 'A learner may know the topic they want to study but not the exact course title. Keyword-only search can miss useful content when descriptions use different wording.',
    approach: [
      'NLP preprocessing prepares course descriptions and user queries.',
      'TF-IDF represents course text as weighted vectors.',
      'KNN and cosine similarity identify courses close to the query.',
      'Query expansion broadens search terms, while Rocchio relevance feedback adjusts results using user preferences.',
      'A Streamlit interface makes the recommender interactive.'
    ],
    details: 'The GitHub repository identifies a Coursera dataset and includes Main.py, GUI.py and a README. The resume does not report Precision@K, Recall@K or NDCG, so no recommendation-quality score is claimed.',
    stack: ['Python', 'Streamlit', 'NLTK', 'Scikit-learn', 'TF-IDF', 'KNN'],
    accent: 'blue',
    visual: 'recommend',
    metrics: []
  },
  {
    id: 'liver-segmentation',
    title: 'Liver Tumor Segmentation',
    subtitle: 'Comparing UNet, UNet++ and a pruned UNet++ model',
    category: 'Computer Vision',
    date: 'April 2026',
    kind: 'Resume + GitHub',
    featured: true,
    repoUrl: 'https://github.com/DivyanshSharmaji/Liver-Tumor-Detection-using-Image-Segmentation-Models-UNet-and-UNet-',
    short: 'A medical-image segmentation project that identifies tumour regions in CT scans using deep-learning models.',
    problem: 'A CT scan contains many background pixels and comparatively small regions of interest. Segmenting the tumour boundary is more specific than simply classifying a scan as positive or negative.',
    approach: [
      'The project uses the LiTS liver CT dataset.',
      'UNet and UNet++ architectures are implemented for pixel-level segmentation.',
      'A pruned UNet++ variant explores a lighter model.',
      'A hybrid loss combines Binary Cross-Entropy and Dice Loss to account for pixel-level errors and mask overlap.'
    ],
    details: 'The public repository listing exposes a README and a notebook named unet-plus-pluscv.ipynb. The resume does not report Dice, IoU, inference time or parameter reduction, so no model performance is invented.',
    stack: ['Python', 'PyTorch', 'OpenCV', 'NumPy', 'Matplotlib', 'UNet', 'UNet++'],
    accent: 'violet',
    visual: 'medical',
    metrics: []
  },
  {
    id: 'indic-translation',
    title: 'English → Assamese Translation',
    subtitle: 'Low-resource Indic language translation with transfer learning',
    category: 'NLP',
    date: 'November 2025',
    kind: 'Resume project',
    featured: true,
    repoUrl: null,
    repoNote: 'A matching public repository link was not identifiable from the available profile snapshot.',
    short: 'Fine-tuning IndicTrans2 for English-to-Assamese translation using SentencePiece tokenization and LoRA.',
    problem: 'Low-resource language pairs often have less parallel training data available. Adapting a multilingual pretrained model is a practical way to build on existing language knowledge.',
    approach: [
      'IndicTrans2 provides the pretrained multilingual translation model.',
      'SentencePiece handles subword tokenization.',
      'PEFT with LoRA adapts the model using trainable low-rank updates.',
      'SacreBLEU is used to evaluate translation output.'
    ],
    details: 'The resume reports a SacreBLEU score of 0.73. SacreBLEU commonly reports BLEU on a 0–100 scale, so the exact output convention should be checked before publishing this as a benchmark.',
    stack: ['Python', 'Transformers', 'IndicTrans2', 'PEFT', 'LoRA', 'SentencePiece', 'SacreBLEU'],
    accent: 'orange',
    visual: 'translation',
    metrics: [{ label: 'Reported score', value: '0.73', note: 'SacreBLEU · scale to verify' }]
  },
  {
    id: 'palm-leaf-roi',
    title: 'Palm Leaf Manuscript ROI',
    subtitle: 'Extracting text regions from historical manuscripts',
    category: 'Computer Vision',
    date: 'GitHub project',
    kind: 'GitHub project',
    featured: false,
    repoUrl: 'https://github.com/DivyanshSharmaji/Palm_Leaf_Manuscript_ROI',
    short: 'A notebook project focused on isolating the text area from images of old palm-leaf manuscripts.',
    problem: 'Historical manuscript images can contain uneven backgrounds, marks and physical wear. Extracting the text region is a useful preprocessing step before OCR or further document analysis.',
    approach: [
      'The repository describes the goal as extracting the area of interest containing text.',
      'The public repository is presented as a Jupyter Notebook project.',
      'The exact preprocessing and segmentation methods should be confirmed from the notebook before describing them as implemented.'
    ],
    details: 'The repository description supports the text-region extraction goal. Specific techniques such as thresholding, contours or morphology are not claimed here because they were not verified from the notebook source.',
    stack: ['Python', 'Jupyter Notebook', 'Computer Vision'],
    accent: 'gold',
    visual: 'manuscript',
    metrics: []
  },
  {
    id: 'quick-aid',
    title: 'Quick Aid',
    subtitle: 'A simple emergency-assistance web experience',
    category: 'Full-Stack Foundations',
    date: 'GitHub project',
    kind: 'GitHub project',
    featured: false,
    repoUrl: 'https://github.com/DivyanshSharmaji/Quick-Aid-Project',
    liveUrl: 'https://quickaidfirst.netlify.app/',
    short: 'A lightweight emergency-help website with first-aid guidance, search, multilingual content and location-sharing information.',
    problem: 'In stressful situations, people need clear instructions and quick access to useful emergency information.',
    approach: [
      'The README describes emergency guidance and concise first-aid instructions.',
      'It lists search, videos, multilingual support and location sharing among the features.',
      'The repository contains HTML, CSS, JavaScript and JSON assets.'
    ],
    details: 'The README describes location sharing, but the precise communication channel and full end-to-end delivery behaviour have not been independently verified. The site should be treated as an informational aid, not a replacement for official emergency services.',
    stack: ['HTML', 'CSS', 'JavaScript', 'JSON'],
    accent: 'coral',
    visual: 'quickaid',
    metrics: []
  }
];

export const skillGroups = [
  {
    title: 'Programming & Web',
    note: 'Languages and browser-side fundamentals',
    items: ['Python', 'Java', 'C', 'C++', 'SQL', 'HTML', 'CSS', 'JavaScript']
  },
  {
    title: 'Machine Learning & AI',
    note: 'Methods and applied AI areas listed on the resume',
    items: ['Machine Learning', 'Deep Learning', 'Data Mining', 'Artificial Intelligence', 'Generative AI', 'LLMs', 'MLOps', 'NLP', 'Computer Vision', 'NumPy', 'Pandas', 'Linear Algebra', 'Probability & Statistics', 'Hadoop', 'Spark']
  },
  {
    title: 'Core Computer Science',
    note: 'Foundations for building and understanding software',
    items: ['OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Arrays', 'Strings', 'Linked Lists', 'Stacks', 'Queues', 'Trees', 'Graphs', 'Tries']
  },
  {
    title: 'Tools & Platforms',
    note: 'Development, analysis and infrastructure tools listed on the resume',
    items: ['AWS', 'Tableau', 'MySQL Workbench', 'Streamlit', 'Jupyter Notebook', 'Anaconda', 'Kaggle', 'VS Code', 'Git', 'GitHub', 'Cisco Packet Tracer', 'Linux Shell', 'Docker', 'Kubernetes']
  },
  {
    title: 'Project Tooling',
    note: 'Libraries and frameworks named across the projects',
    items: ['PyTorch', 'Transformers', 'Scikit-learn', 'NLTK', 'OpenCV', 'Matplotlib', 'CLIP', 'Vision Transformers', 'PEFT', 'LoRA', 'SentencePiece', 'SacreBLEU', 'Word2Vec', 'AES-CTR', 'TF-IDF', 'KNN']
  }
];

export const education = [
  { degree: 'Master of Computer Applications', school: 'National Institute of Technology, Patna', result: '9.41 / 10.0', detail: '4th semester', date: 'June 2027', current: true },
  { degree: 'Bachelor of Computer Applications', school: 'MASMS, Jaipur · University of Rajasthan', result: '80.1%', detail: '', date: 'July 2024' },
  { degree: 'Senior Secondary · CBSE', school: 'MPS, Jaipur', result: '92%', detail: '', date: 'July 2021' },
  { degree: 'Secondary · CBSE', school: 'JIPS, Jaipur', result: '90.6%', detail: '', date: 'May 2019' }
];

export const achievements = [
  { title: 'NIMCET', value: 'All India Rank 534', detail: 'National-level MCA entrance examination' },
  { title: 'ZEPHYR · King of Codes', value: '1st Runner-Up', detail: 'Coding competition achievement' }
];

export const certifications = [
  { title: 'An Introduction to LLMs', issuer: 'NPTEL', result: 'Elite + Silver', date: 'November 2026' },
  { title: 'Applied Accelerated AI', issuer: 'NPTEL', result: 'Elite + Silver', date: 'November 2026' },
  { title: 'CodeClash 1.0 Coding Competition', issuer: 'Competition', result: 'Certificate', date: 'March 2026' },
  { title: 'Code-Detox · Version25', issuer: 'NIT Trichy', result: 'Certificate', date: 'February 2025' },
  { title: 'MAISM National Hackathon', issuer: 'Hackathon', result: 'Certificate', date: 'September 2022' }
];

export const codingProfiles = ['LeetCode', 'CodeChef', 'GeeksForGeeks'];
