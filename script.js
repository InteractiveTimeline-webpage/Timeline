// Milestone data
const milestoneData = {
  "ENIAC (1945)": {
    img: "img/eni.jpg",
    description: "The Electronic Numerical Integrator and Computer (ENIAC) was the first general-purpose electronic computer, designed during World War II for the U.S. Army. It used almost 18,000 vacuum tubes, filling an entire room and consuming vast amounts of electricity. ENIAC was capable of performing thousands of calculations per second, a speed unimaginable at the time. It was mainly used for military calculations, such as artillery firing tables. Despite its size and complexity, it represented the transition from mechanical calculators to fully electronic computing.",
    impact: "ENIAC demonstrated that electronic computing could solve real-world problems much faster than humans or older machines. Its success sparked government and industrial interest in further research and funding for computing technology. ENIAC’s architecture laid the foundation for programmable machines and inspired later designs. Although it was eventually obsolete, it set the stage for the rapid evolution of digital computers. This milestone is considered the birth of the electronic computer age."
  },
  "Transistor (1947)": {
    img: "img/tr.jpg",
    description: "The transistor, invented at Bell Labs, was a revolutionary electronic component that replaced vacuum tubes. It was far smaller, more durable, and consumed less power, making it ideal for miniaturizing electronic devices. The first prototype was created in 1947, and it quickly proved its value in amplifying and switching signals. Unlike vacuum tubes, transistors generated little heat and had a much longer lifespan. This tiny device became the cornerstone of modern electronics and computing.",
    impact: "The transistor paved the way for smaller, cheaper, and more reliable computers. It enabled the development of portable electronics, radios, and eventually the microprocessor. Without transistors, personal computers, smartphones, and modern digital devices would not exist. Its invention marked the beginning of the second generation of computers. Today, billions of transistors are embedded in every microchip, powering nearly all modern technology."
  },
  "Integrated Circuit (1958)": {
    img: "img/IC.jpg",
    description: "The integrated circuit (IC), invented by Jack Kilby and Robert Noyce, combined multiple electronic components into a single silicon chip. Before ICs, circuits were built using separate transistors, resistors, and wires. This innovation dramatically reduced the size of computers while increasing performance. ICs also lowered costs, making electronics more accessible. They represented a giant leap toward compact and efficient computing.",
    impact: "Integrated circuits made computers faster, smaller, and more affordable, fueling the development of microcomputers. They also enabled the rise of consumer electronics such as calculators and digital watches. ICs became the building blocks of modern processors, memory, and storage. Their invention revolutionized both computing and everyday life. The integrated circuit remains at the heart of nearly every electronic device today."
  },
  "UNIVAC I (1951)": {
    img: "img/k.jpg",
    description: "The UNIVAC I (Universal Automatic Computer I) was the first commercially available computer in the United States. Built by J. Presper Eckert and John Mauchly, it was designed for business and government use. Unlike earlier machines, UNIVAC was capable of handling large amounts of data. It became famous for predicting the 1952 U.S. presidential election outcome on live television. This made computing visible to the public for the first time.",
    impact: "UNIVAC I demonstrated that computers had practical applications beyond science and the military. Businesses and governments began adopting them for payroll, census data, and record-keeping. It marked the beginning of the commercial computer industry. The success of UNIVAC encouraged competition, especially from IBM. This milestone showed the potential of computing to influence society directly."
  },
  "IBM System/360 (1964)": {
    img: "img/j.jpg",
    description: "The IBM System/360 was a family of mainframe computers designed to offer compatibility across models. Businesses could upgrade to larger systems without rewriting software, saving time and resources. It was widely adopted in banking, government, and scientific research. The System/360 supported both business and scientific applications, making it versatile. Its design reflected IBM’s dominance in the computer industry during the 1960s.",
    impact: "The System/360 set a new standard for scalable computing. It gave organizations confidence that their investments would remain relevant as technology improved. This concept of compatibility influenced future hardware and software design. The System/360 also strengthened IBM’s position as the leader in enterprise computing. It shaped how large-scale computing systems are built and used today."
  },
  "Computer Mouse (1968)": {
    img: "img/m.jpg",
    description: "The computer mouse was introduced by Douglas Engelbart during his famous “Mother of All Demos.” It was a small, wooden device with wheels that allowed users to move a cursor on a screen. Before the mouse, people interacted with computers using punch cards and command lines. This invention made computers more intuitive and easier for everyday users. Although it was simple, the mouse opened the door to graphical user interfaces (GUIs).",
    impact: "The mouse transformed how people interacted with computers, making them more user-friendly. It paved the way for operating systems like Windows and Mac OS, which relied heavily on point-and-click navigation. Without the mouse, personal computing would have remained limited to specialists. Its widespread adoption made computers more accessible to the general public. This innovation helped bridge the gap between complex technology and everyday use."
  },
  "Microprocessor (1971)": {
    img: "img/microprocessor.jpg",
    description: "Intel introduced the 4004 microprocessor, the first CPU placed entirely on a single chip. It could perform the functions of a much larger machine but was compact and efficient. This innovation integrated thousands of transistors into one small silicon component. It marked the beginning of computers that could fit on desktops or even in handheld devices. The microprocessor was the foundation of the personal computer revolution.",
    impact: "The microprocessor changed the world by enabling small, affordable, and powerful computers. It gave rise to the home computer, gaming consoles, and countless digital devices. This invention democratized computing, putting it into schools, businesses, and homes. Over time, microprocessors became more powerful and energy-efficient. Today, they are embedded in everything from laptops to smartphones and cars."
  },
  "Apple I (1976)": {
    img: "img/apple i.jpg",
    description: "The Apple I was one of the first personal computers and was designed by Steve Wozniak and marketed by Steve Jobs. Unlike earlier computers, it was sold as a fully assembled motherboard. Users still had to provide their own case, keyboard, and display. It was simple but signaled the rise of computing for hobbyists and individuals. The Apple I marked the beginning of Apple’s journey as a technology giant.",
    impact: "The Apple I showed that computers could be personal and accessible. It inspired a generation of enthusiasts to explore computing at home. Its success encouraged the growth of the home computing market. It also set the stage for the Apple II, which became a major commercial success. This milestone represents the shift from institutional to personal use of computers."
  },
  "IBM Personal Computer (1981)": {
    img: "img/ibm.jpg",
    description: "IBM released its first personal computer, known as the IBM 5150, which became a model for the PC industry. It used open architecture, allowing third-party companies to create compatible hardware and software. This flexibility contributed to its popularity in both business and personal settings. The IBM PC quickly became the gold standard of personal computing. It also influenced the design of countless other computers.",
    impact: "The IBM PC’s open architecture created a competitive ecosystem of hardware and software developers. This helped standardize the personal computer industry. Businesses adopted PCs rapidly, making them essential tools in offices. Its influence extended to homes, where PCs became increasingly common. The IBM PC defined the future of personal computing for decades."
  },
  "Microsoft Windows (1985)": {
    img: "img/windows1.jpg",
    description: "Microsoft launched Windows 1.0 as a graphical interface for MS-DOS. It allowed users to interact with computers using windows, icons, and menus. Although basic, it introduced features like multitasking and graphical file management. Windows was designed to make personal computers more user-friendly. It marked the beginning of Microsoft’s dominance in operating systems..",
    impact: "Windows changed the way people used personal computers, making them more accessible to non-technical users. Over time, it became the most widely used operating system in the world. It created a platform for software developers to build countless applications. This made personal computing more versatile and widespread. Microsoft Windows set the foundation for modern PC use globally."
  },
  "World Wide Web (1991)": {
    img: "img/www.jpg",
    description: "The World Wide Web was created by Tim Berners-Lee to link information across different systems. It introduced key technologies like HTML, URLs, and browsers. For the first time, people could navigate and share documents easily online. The Web turned the internet into a global information-sharing platform. It revolutionized how people accessed knowledge and communicated.",
    impact: "The Web connected the world in ways never seen before. It transformed communication, education, and commerce. Businesses, governments, and individuals quickly adopted it for daily use. It became the backbone of modern society, shaping culture and economies. The World Wide Web is one of the most important inventions in human history."
  },
  "Google (1998)": {
    img: "img/google.jpg",
    description: "Google was founded by Larry Page and Sergey Brin as a search engine that ranked pages based on their relevance using PageRank. Unlike earlier search engines, it provided faster and more accurate results. It quickly became the most popular tool for finding information online. Google’s simple interface made it easy for anyone to use. Over time, Google expanded beyond search to include email, maps, and countless other services.",
    impact: "Google transformed how people access and use information. It democratized knowledge by making it instantly available to anyone with an internet connection. Businesses began optimizing websites for search, leading to the rise of digital marketing. Google’s dominance also reshaped technology with innovations in AI, mobile platforms, and cloud computing. Today, it is one of the most influential companies in the world."
  },
  "Cloud Computing (2006)": {
    img: "img/cm.jpg",
    description: "Cloud computing emerged as a way to store and process data over the internet rather than on local machines. Companies like Amazon popularized it with services such as Amazon Web Services (AWS). It allowed businesses and individuals to scale resources on demand. Cloud technology enabled remote collaboration and easier access to software and files. This innovation changed how organizations manage their IT infrastructure.",
    impact: "Cloud computing reduced the need for expensive hardware and data centers. It gave startups and small businesses access to enterprise-level technology. Remote work, online collaboration, and global communication became more efficient. The cloud also supports streaming services, social media, and big data analysis. It is now a foundation of the modern digital world."
  },
  "Smartphones (2007)": {
    img: "img/smartphone.jpg",
    description: "The launch of the first iPhone in 2007 marked the beginning of the modern smartphone era. Smartphones combined communication, computing, internet access, and entertainment in one device. They replaced many separate tools like cameras, music players, and GPS systems. The rise of app stores expanded functionality, creating new industries. Smartphones quickly became indispensable in daily life worldwide.",
    impact: "Smartphones transformed how people communicate, work, and socialize. They fueled the growth of social media, e-commerce, and mobile gaming. Businesses adapted to mobile-first strategies, making services accessible anytime and anywhere. Smartphones also became essential for education, navigation, and financial transactions. Their influence continues to shape modern culture and technology."
  },
  "Artificial Intelligence (2010s)": {
    img: "img/ai.jpg",
    description: "The 2010s saw rapid growth in artificial intelligence, driven by advances in machine learning and big data. AI applications expanded into voice assistants, recommendation systems, and image recognition. Companies like Google, Apple, and Amazon integrated AI into their products. Breakthroughs in deep learning made machines capable of complex problem-solving. AI became a driving force in nearly every industry.",
    impact: "AI revolutionized industries such as healthcare, transportation, and entertainment. It improved efficiency by automating routine tasks. AI-driven recommendations reshaped how people consume media, shop, and communicate. It also raised questions about ethics, privacy, and the future of work. The AI boom marked the beginning of an era where machines increasingly augment human decision-making."
  },
  "Quantum Computing (2019)": {
    img: "img/quantum.jpg",
    description: "Quantum computing uses quantum bits, or qubits, to perform calculations far beyond the capability of classical computers. In 2019, Google claimed “quantum supremacy” by solving a problem in seconds that would take traditional supercomputers thousands of years. Unlike traditional binary systems, qubits can represent multiple states at once. This technology has the potential to revolutionize cryptography, medicine, and materials science. Although still experimental, progress has been rapid.",
    impact: "Quantum computing could break current encryption methods, forcing the development of new security systems. It offers solutions for problems too complex for today’s computers, such as drug discovery and climate modeling. Industries are investing heavily in research to harness its potential. Governments see it as a critical frontier in technology competition. While not yet mainstream, it represents a leap forward in computational power."
  },
  "5G Networks (2020)": {
    img: "img/5g.jpg",
    description: "The rollout of 5G networks in 2020 introduced the next generation of wireless communication. 5G promised faster internet speeds, lower latency, and higher capacity compared to 4G. It was designed to connect billions of devices, supporting the Internet of Things (IoT). The technology is essential for innovations like autonomous vehicles, smart cities, and remote surgeries. Its adoption began in major cities and quickly expanded worldwide.",
    impact: "5G enables real-time communication for applications that require instant responsiveness. It improves mobile experiences with faster downloads, streaming, and cloud gaming. Industries such as healthcare, transportation, and manufacturing are leveraging 5G for efficiency and automation. The technology also accelerates the development of connected devices and AI-driven systems. With its global rollout, 5G is reshaping how people and machines interact."
  },
  
};

// Generate milestone cards (title only)
const timeline = document.getElementById("timeline");
Object.keys(milestoneData).forEach(milestone => {
  const card = document.createElement("div");
  card.className = "milestone";
  card.innerHTML = `<h2>${milestone}</h2>`;
  card.onclick = () => openModal(card);
  timeline.appendChild(card);
});

// Open modal
function openModal(element) {
  const modal = document.getElementById('modal');
  const img = document.getElementById('modal-img');
  const title = document.getElementById('modal-title');
  const text = document.getElementById('modal-text');

  const milestone = element.querySelector('h2').textContent;
  const data = milestoneData[milestone];

  img.src = data.img;
  title.textContent = milestone;
  text.innerHTML = `
    <div class="section">
      <h3>Description</h3>
      <p>${data.description}</p>
    </div>
    <div class="section">
      <h3>Impact</h3>
      <p>${data.impact}</p>
    </div>
  `;

  modal.style.display = "flex";
  setTimeout(() => modal.classList.add('show'), 10);
}

// Close modal
function closeModal() {
  const modal = document.getElementById('modal');
  modal.classList.remove('show');
  setTimeout(() => modal.style.display = "none", 400);
}
