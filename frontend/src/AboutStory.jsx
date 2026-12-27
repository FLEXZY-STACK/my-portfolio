const learning = ["Machine Learning and model development.", "Deep Learning and Neural Networks.", "TensorFlow and practical model implementation.", "Computer Vision.", "Natural Language Processing.", "Generative AI and Large Language Models."];
const interests = ["Machine Learning.", "Deep Learning.", "Computer Vision.", "Natural Language Processing (NLP).", "Generative Artificial Intelligence.", "Large Language Models (LLMs).", "Intelligent Systems and AI-powered applications."];

export default function AboutStory() {
  return (
    <div style={{ maxWidth: "75ch" }}>
      <div className="bio">
        <img src="/profile.jpg" alt="Prince Adu Opoku" />
        <p><strong>Prince Adu Opoku</strong><br />Aspiring AI Engineer | Machine Learning Enthusiast | IT Student</p>
      </div>
      <p>I am Prince Adu Opoku, a passionate technology enthusiast from Ghana, currently pursuing a degree in Information Technology at the Kwame Nkrumah University of Science and Technology (KNUST), where I am a Level 300 student.</p>
      <p>My journey into technology began long before university. From childhood, I had a strong ambition to become a Software Engineer. What started as a dream gradually developed into a deep passion for computing, programming, and building technology-driven solutions.</p>
      <p>I completed my Junior High School education in 2021 at Willy Taylor Academy, Asuadei, in the Ahafo Ano Region. I proceeded to Prempeh College in January, where I studied General Science. Although my secondary education focused on Biology rather than Information Technology, my interest in technology never faded. I remained determined to pursue my dream of building a career in the tech industry.</p>
      <p>In 2024, after completing my secondary education, I gained admission to KNUST to study Information Technology. This marked an important milestone in my journey towards becoming a technology professional.</p>

      <h2>My Journey into Artificial Intelligence</h2>
      <p>During my first year at university, I became increasingly interested in Artificial Intelligence and began exploring the field independently. I was fascinated by how machines could learn from data, recognise patterns, make predictions, and solve problems that traditionally required human intelligence.</p>
      <p>This curiosity led me to Python programming and eventually into Machine Learning. I began studying the mathematical and statistical foundations of Machine Learning, understanding algorithms, training models, evaluating their performance, and applying them to practical problems.</p>
      <p>A significant milestone in my journey was completing Andrew Ng’s Machine Learning Specialization on Coursera. His teaching approach and ability to simplify complex concepts strengthened my understanding and motivated me to explore the field more deeply.</p>
      <p>Since then, I have continued developing my skills through hands-on experimentation, independent research, and practical projects involving real-world datasets. I believe that understanding the principles behind an algorithm is just as important as knowing how to implement it.</p>

      <h2>What I Am Currently Learning</h2>
      <p>I am currently advancing my knowledge through the IBM AI Engineering Professional Certificate on Coursera, a 16-course professional programme. Having completed several courses, I am expanding my understanding of:</p>
      <ul style={{ paddingLeft: "1.2rem" }}>{learning.map((i) => <li key={i}>{i}</li>)}</ul>
      <p>My learning approach combines theoretical understanding with practical implementation because I believe the real value of technology lies in its ability to solve meaningful problems.</p>

      <h2>My Technical Interests</h2>
      <p>My primary interests lie in Artificial Intelligence and its applications, particularly:</p>
      <ul style={{ paddingLeft: "1.2rem" }}>{interests.map((i) => <li key={i}>{i}</li>)}</ul>
      <p>I also enjoy working with Python and its ecosystem of data science and machine learning libraries, including NumPy, Pandas, Matplotlib, Scikit-learn, and TensorFlow.</p>

      <h2>My Vision</h2>
      <p>My ambition is to become a highly skilled AI Engineer capable of designing, developing, and deploying intelligent systems that solve real-world challenges.</p>
      <p>I am particularly interested in contributing to technological advancement in Africa by exploring how Artificial Intelligence can address problems across different industries and improve everyday life.</p>
      <p>I understand that becoming an excellent engineer is a continuous process. It requires discipline, curiosity, critical thinking, experimentation, and a willingness to learn from failure.</p>
      <p>I am committed to that process: learning continuously, building consistently, and transforming knowledge into practical solutions.</p>
      <p>I am not just learning how technology works; I am preparing to build what comes next.</p>
      <p><strong>Learning. Building. Innovating. Shaping the future with AI.</strong></p>
    </div>
  );
}