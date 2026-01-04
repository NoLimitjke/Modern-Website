const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Senior Frontend Developer',
    image: 'https://i.pinimg.com/736x/75/c4/c7/75c4c7c3fc82780aabcf0077cc5aa780.jpg',
    content:
      "Code Flow AI transformed my coding workflow. The AI-powered suggestions save hours of debugging, and the platform's intuitive interface makes complex projects feel effortless.",
  },
  {
    name: 'Michael Chen',
    role: 'Full Stack Engineer',
    image: 'https://i.pinimg.com/736x/4c/cc/10/4ccc10195a77919ad9f40062e563a96b.jpg',
    content:
      'As a full-stack developer, Code Flow AI is my secret weapon. It understands my Next.js + Prisma stack perfectly and generates production-ready code faster than any other tool.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Lead UI/UX Designer',
    image: 'https://i.pinimg.com/1200x/b2/77/72/b27772c4cb985453b72d7e0489fbfe16.jpg',
    content:
      'Code Flow AI bridges the gap between design and development. It converts my Figma prototypes into responsive Tailwind components flawlessly, saving our team weeks of work.',
  },
  {
    name: 'David Kim',
    role: 'DevOps Architect',
    image: 'https://i.pinimg.com/736x/07/84/94/078494a4ece8ecefb450efadad69ae4e.jpg',
    content:
      'Deploying AI-assisted projects has never been smoother. Code Flow AI generates optimized Docker configs and Vercel deployments that pass security audits on the first try.',
  },
  {
    name: 'Anna Petrova',
    role: 'Senior React Developer',
    image: 'https://i.pinimg.com/736x/93/81/88/938188019aec2b3726c1cf6389a5e41f.jpg',
    content:
      "Code Flow AI understands React patterns better than most senior devs. The TypeScript integration is impeccable, and it caught edge cases I would've missed in production.",
  },
  {
    name: 'James Wilson',
    role: 'Backend Team Lead',
    image: 'https://i.pinimg.com/736x/58/ab/62/58ab6252fd8598f737134cedaf524653.jpg',
    content:
      "From Prisma schemas to REST APIs, Code Flow AI handles our entire backend stack. The generated code follows our team's conventions perfectly and scales beautifully.",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16">
          {/*Left side - Header*/}
          <div className="lg:w-1/2 w-full text-center lg:text-left">
            <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold  mb-4 sm:mb-6">
              What developers are saying about us
            </h2>
            <p className="text-gray-400 text-base text-xl sm:text-lg max-w-2xl mx-auto">
              Everything you need to build, test, and deploy applications with AI-powered
              development tools.
            </p>
          </div>
          {/*Right side - Testimonials*/}
          <div className="lg:w-1/2 w-full">
            <div className="space-y-6 sm:space-y-8">
              {testimonials.map((testimonial, key) => (
                <div
                  key={key}
                  className="bg-slate-900/50 p-4 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="shrink-0">
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                        {' '}
                        "
                      </div>
                    </div>

                    <div className="grow">
                      <p className="text-white text-base sm:text-lg leading-relaxe mb-3 sm:mb-4">
                        {testimonial.content}
                      </p>
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover "
                        />
                        <div>
                          <h4 className="font-semibold text-white text-sm sm:text-base">
                            {testimonial.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-gray-400">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
