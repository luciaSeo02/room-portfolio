import { useLang } from "../context/LangContext";
import { motion } from "framer-motion";

export default function About() {
  const { lang } = useLang();
  const content = {
    en: {
      title: "About me",
      paragraphs: [
        "Hi! I’m Lucía, a fullstack web developer and 3D artist from A Coruña, Spain.",
        "I’ve always been drawn to the digital and creative world, so when the new Bachelor’s Degree in Digital Creation (2020–24) was launched, I didn’t hesitate to enroll. It was a multidisciplinary program that covered everything from film production and direction to animation, 3D, programming, and video games.",
        "During my studies I realized that what I enjoyed most was programming. I learned object-oriented programming, OpenGL, Python, Unreal Engine... and even developed small video games as part of my coursework. I also completed an internship where I was able to apply my skills in a real environment.",
        "After graduating I specialized in web development, and since August 2026 I've been working as a fullstack developer at a software company, where we build websites with Symfony, Vue, MariaDB and Docker. In my personal projects I keep exploring the React and TypeScript ecosystem, as in mytrckr, a complete platform built with Next.js, NestJS and PostgreSQL.",
        "I also take on freelance work: a website for a local guitar and metal-art workshop, and 3D models for Fiverr clients.",
        "Beyond academics, I’ve always loved creating. I share my 3D projects on Instagram, TikTok and YouTube, and I’m passionate about video games, both as a player and as an organizer: every year I volunteer at the Euskal Encounter, helping to manage tournaments and activities, which has strengthened my communication and teamwork skills.",
        "I enjoy building complete products, from the database to the interface, and taking care of the visual details that come from my creative side. I'm always happy to hear about interesting projects and people to collaborate with.",
      ],
      skillsTitle: "Skills & Tools",
      skillGroups: [
        { title: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js", "Vue", "Tailwind CSS", "Three.js"] },
        { title: "Backend", items: ["PHP · Symfony", "Node.js", "NestJS"] },
        { title: "Databases", items: ["MariaDB / MySQL", "PostgreSQL", "Prisma", "SQL"] },
        { title: "Tools", items: ["Docker", "Git & GitHub", "Vercel"] },
        { title: "3D & video", items: ["Blender", "ZBrush", "Animation", "DaVinci Resolve", "Unreal Engine"] },
      ],
    },
    es: {
      title: "Sobre mí",
      paragraphs: [
        "¡Hola! Soy Lucía, desarrolladora web fullstack y artista 3D de A Coruña.",
        "Siempre me ha atraído el mundo digital y creativo, así que cuando apareció el Grado en Creación Digital, Animación y Videojuegos (2020–24), no dudé en matricularme: era una carrera multidisciplinar que combinaba desde producción y dirección audiovisual hasta animación, 3D, programación y videojuegos.",
        "Durante esos años descubrí que la parte que más me apasionaba era la programación. Aprendí conceptos como programación orientada a objetos, OpenGL, Python, Unreal Engine... con los que incluso llegué a crear pequeños videojuegos. También realicé prácticas que me permitieron aplicar lo aprendido en un entorno real.",
        "Al graduarme me especialicé en desarrollo web, y desde agosto de 2026 trabajo como desarrolladora fullstack en una empresa de software, donde hacemos webs con Symfony, Vue, MariaDB y Docker. En mis proyectos personales sigo explorando el ecosistema de React y TypeScript, como en mytrckr, una plataforma completa con Next.js, NestJS y PostgreSQL.",
        "También hago encargos como freelance: una web para un taller artesano de guitarras y arte en metal, y modelos 3D para clientes de Fiverr.",
        "Además de lo académico, siempre me ha gustado crear. Comparto mis proyectos 3D en redes como Instagram, TikTok y YouTube, y disfruto explorando nuevas formas de expresión digital. También soy una apasionada de los videojuegos, tanto como jugadora como organizadora: cada año participo como voluntaria en la Euskal Encounter, colaborando en la gestión de torneos y actividades, lo que me ha dado experiencia en comunicación y trabajo en equipo.",
        "Me gusta construir productos completos, de la base de datos a la interfaz, y cuidar los detalles visuales que vienen de mi lado creativo. Siempre me apetece conocer proyectos interesantes y gente con la que colaborar.",
      ],
      skillsTitle: "Habilidades y herramientas",
      skillGroups: [
        { title: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js", "Vue", "Tailwind CSS", "Three.js"] },
        { title: "Backend", items: ["PHP · Symfony", "Node.js", "NestJS"] },
        { title: "Bases de datos", items: ["MariaDB / MySQL", "PostgreSQL", "Prisma", "SQL"] },
        { title: "Herramientas", items: ["Docker", "Git & GitHub", "Vercel"] },
        { title: "3D y vídeo", items: ["Blender", "ZBrush", "Animación", "DaVinci Resolve", "Unreal Engine"] },
      ],
    },
  };

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="about"
      className="relative min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 pt-20 pb-16"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.25),transparent_70%)]"></div>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center md:flex-row md:items-center md:gap-12">
          <motion.div
            variants={item}
            className="flex-shrink-0 mb-10 md:mb-0 md:mr-6"
          >
            <motion.img
              src="/assets/me2.webp"
              alt="Lucía"
              className="w-60 h-60 md:w-80 md:h-80 rounded-full object-cover shadow-2xl border-4 border-white
             select-none pointer-events-none"
              draggable="false"
              onContextMenu={(e) => e.preventDefault()}
              animate={{ y: [0, -8, 0], rotate: [0, 1, 0, -1, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.div variants={item} className="md:flex-1 md:max-w-3xl">
            <motion.h3
              variants={item}
              className="text-3xl font-bold mb-2 text-center md:text-left"
            >
              {content[lang].title}
            </motion.h3>

            <motion.div
              variants={item}
              className="w-16 md:w-20 h-[2px] bg-blue-500 mb-6 mx-auto md:mx-0 rounded"
            />
            <div className="space-y-4 text-gray-700 text-lg leading-loose max-w-2xl text-justify md:text-left">
              {content[lang].paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  variants={item}
                  className={i === 0 ? "text-gray-800 font-medium" : ""}
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div variants={item} className="mt-16">
          <h4 className="text-2xl font-semibold mb-4 text-center md:text-left">
            {content[lang].skillsTitle}
          </h4>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content[lang].skillGroups.map((group) => (
              <motion.div key={group.title} variants={item}>
                <h5 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">
                  {group.title}
                </h5>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.li
                      key={skill}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-blue-100 text-blue-600 text-sm font-medium px-4 py-2 rounded-full shadow-md hover:bg-blue-200 transition"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
