import { motion } from 'motion/react';
import { Instagram, Youtube, Facebook, Twitter, Linkedin, ChevronDown, Link } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export function HeroSection() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const platforms = [
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com',
      color: 'from-purple-600 to-pink-600',
      image: 'https://images.unsplash.com/photo-1644771571408-f2b3b8782f41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNvbnRlbnR8ZW58MXx8fHwxNzY3MTgzNzU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com',
      color: 'from-red-600 to-red-700',
      image: 'https://images.unsplash.com/photo-1605211419780-4f71a6227d21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHZpZGVvJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjcyNjEyMzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'TikTok',
      icon: Youtube,
      url: 'https://tiktok.com',
      color: 'from-black to-gray-900',
      image: 'https://images.unsplash.com/photo-1656907959288-f5aa29da7020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwY29udGVudCUyMGNyZWF0aW9ufGVufDF8fHx8MTc2NzI0NTQwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com',
      color: 'from-blue-400 to-blue-600',
      image: 'https://images.unsplash.com/photo-1628489529253-9f3164fcbd8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwY3JlYXRvciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjcyNjYwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com',
      color: 'from-blue-600 to-blue-700',
      image: 'https://images.unsplash.com/photo-1554941829-202a0b2403b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHN0dWRpb3xlbnwxfHx8fDE3NjcxOTc5NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com',
      color: 'from-blue-700 to-blue-800',
      image: 'https://images.unsplash.com/photo-1431068799455-80bae0caf685?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjcyNjYwNDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'LYNK',
      icon: Link,
      url: 'https://lynk.id',
      color: 'from-green-500 to-teal-600',
      image: 'https://images.unsplash.com/photo-1628489529253-9f3164fcbd8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwY3JlYXRvciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjcyNjYwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    fade: true,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      <Slider {...settings} className="hero-slider h-screen">
        {platforms.map((platform, index) => (
          <div key={platform.name}>
            <div className="relative h-screen flex items-center justify-center">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 z-0">
                <ImageWithFallback
                  src={platform.image}
                  alt={`${platform.name} background`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-violet-950/90 via-purple-900/85 to-fuchsia-900/90" />
              </div>

              {/* Content */}
              <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="space-y-6"
                >
                  <div className="flex justify-center mb-6">
                    <motion.div
                      className={`w-24 h-24 bg-gradient-to-br ${platform.color} rounded-full flex items-center justify-center shadow-2xl`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <platform.icon className="text-white" size={48} />
                    </motion.div>
                  </div>

                  <h1 className="text-5xl md:text-7xl text-white tracking-tight">
                    Connect on {platform.name}
                  </h1>

                  <p className="text-xl md:text-2xl text-purple-200 max-w-3xl mx-auto">
                    If you want to know about future technology and its professions, follow to get the latest info updates
                  </p>

                  <div className="pt-6">
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r ${platform.color} text-white rounded-full hover:shadow-2xl hover:scale-105 transform transition-all duration-300`}
                    >
                      <platform.icon size={24} />
                      <span>Follow on {platform.name}</span>
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Scroll Indicator */}
      <motion.button
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white cursor-pointer z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={scrollToAbout}
      >
        <ChevronDown size={40} />
      </motion.button>

      <style>{`
        .hero-slider .slick-dots {
          bottom: 80px;
          z-index: 20;
        }
        .hero-slider .slick-dots li button:before {
          font-size: 12px;
          color: white;
          opacity: 0.5;
        }
        .hero-slider .slick-dots li.slick-active button:before {
          opacity: 1;
          color: white;
        }
        .hero-slider .slick-prev,
        .hero-slider .slick-next {
          z-index: 20;
          width: 50px;
          height: 50px;
        }
        .hero-slider .slick-prev:before,
        .hero-slider .slick-next:before {
          font-size: 50px;
          opacity: 0.75;
        }
        .hero-slider .slick-prev {
          left: 25px;
        }
        .hero-slider .slick-next {
          right: 25px;
        }
        .hero-slider .slick-prev:hover:before,
        .hero-slider .slick-next:hover:before {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}