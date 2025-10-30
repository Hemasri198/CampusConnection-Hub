// client/src/pages/HomePage.js
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Import ALL your images
import heroImage from '../assets/hero-image.jpg'; // Or your chosen hero image
import iconCollaboration from '../assets/icon-collaboration.png';
import iconProjects from '../assets/icon-projects.png';
import iconSkills from '../assets/icon-skills.png';
import iconResources from '../assets/icon-resources.png'; // NEW
import iconAI from '../assets/icon-ai.png'; // NEW
import iconMentorship from '../assets/icon-mentorship.png'; // NEW

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

// --- Styled Components ---
const PageWrapper = styled(motion.div)`
  overflow-x: hidden;
`;

const HeroSection = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 8%;
  min-height: 90vh;
  background: linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${heroImage});
  background-size: cover;
  background-position: center;
`;

const HeroText = styled(motion.div)`
  max-width: 50%;
`;

const Headline = styled(motion.h1)`
  font-size: 3.5rem;
  line-height: 1.2;
  margin-bottom: 1rem;
  color: var(--text-color);
`;

const Subheadline = styled(motion.p)`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: var(--text-secondary-color);
`;

const HeroCTAButton = styled(motion(Link))`
  background-color: var(--primary-color);
  color: var(--white-color);
  padding: 1rem 2.5rem;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  box-shadow: 0 4px 15px rgba(74, 144, 226, 0.4);
`;

const FeaturesSection = styled.section`
  padding: 5rem 8%;
  text-align: center;
  background-color: #f7faff;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const SectionSubtitle = styled(motion.p)`
  font-size: 1.1rem;
  color: var(--text-secondary-color);
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const FeaturesGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
`;

const FeatureCard = styled(motion.div)`
  background: var(--card-background-color);
  padding: 2.5rem 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px var(--shadow-color);
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const FeatureIcon = styled.img`
  height: 64px;
  margin-bottom: 1.5rem;
`;

const FeatureTitle = styled.h3`
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
`;

const FeatureText = styled.p`
  color: var(--text-secondary-color);
  margin-bottom: 2rem;
  flex-grow: 1;
`;

const LearnMoreButton = styled(Link)`
  font-weight: 600;
  color: var(--primary-color);
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;

  &:hover {
    background-color: var(--primary-color);
    color: var(--white-color);
    border-color: var(--primary-color);
  }
`;

const HomePage = () => {
  return (
    <PageWrapper
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <HeroSection>
        <HeroText variants={containerVariants} initial="hidden" animate="visible">
          <Headline variants={itemVariants}>Connect, Collaborate, and Create on Campus.</Headline>
          <Subheadline variants={itemVariants}>
            The ultimate platform for students to find project partners, share ideas, and build an amazing portfolio.
          </Subheadline>
          <HeroCTAButton
            to="/register"
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Get Started for Free
          </HeroCTAButton>
        </HeroText>
      </HeroSection>

      <FeaturesSection>
        <SectionTitle variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          A Hub Built For Student Success
        </SectionTitle>
        <SectionSubtitle variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          Unlock your potential with powerful tools designed to help you thrive.
        </SectionSubtitle>
        <FeaturesGrid variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          
          <FeatureCard variants={itemVariants} whileHover={{ y: -10, scale: 1.03, boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)" }}>
            <div>
              <FeatureIcon src={iconCollaboration} alt="Collaboration" />
              <FeatureTitle>Find Teammates</FeatureTitle>
              <FeatureText>Discover students with complementary skills for your next big project.</FeatureText>
            </div>
            <LearnMoreButton to="/features">Learn More</LearnMoreButton>
          </FeatureCard>

          <FeatureCard variants={itemVariants} whileHover={{ y: -10, scale: 1.03, boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)" }}>
            <div>
              <FeatureIcon src={iconProjects} alt="Projects" />
              <FeatureTitle>Showcase Projects</FeatureTitle>
              <FeatureText>Build a portfolio of your work to impress recruiters and peers.</FeatureText>
            </div>
            <LearnMoreButton to="/features">Learn More</LearnMoreButton>
          </FeatureCard>

          <FeatureCard variants={itemVariants} whileHover={{ y: -10, scale: 1.03, boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)" }}>
            <div>
              <FeatureIcon src={iconSkills} alt="Skills" />
              <FeatureTitle>Develop Skills</FeatureTitle>
              <FeatureText>Join projects that challenge you and help you learn new technologies.</FeatureText>
            </div>
            <LearnMoreButton to="/features">Learn More</LearnMoreButton>
          </FeatureCard>

          <FeatureCard variants={itemVariants} whileHover={{ y: -10, scale: 1.03, boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)" }}>
            <div>
              <FeatureIcon src={iconResources} alt="Resource Hub" />
              <FeatureTitle>Resource Hub</FeatureTitle>
              <FeatureText>Access a curated library of tutorials, notes, and tools shared by the community.</FeatureText>
            </div>
            <LearnMoreButton to="/features">Learn More</LearnMoreButton>
          </FeatureCard>

          <FeatureCard variants={itemVariants} whileHover={{ y: -10, scale: 1.03, boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)" }}>
            <div>
              <FeatureIcon src={iconAI} alt="AI Tools" />
              <FeatureTitle>AI-Powered Tools</FeatureTitle>
              <FeatureText>Use AI to brainstorm project ideas, summarize articles, and debug code snippets.</FeatureText>
            </div>
            <LearnMoreButton to="/features">Learn More</LearnMoreButton>
          </FeatureCard>
          
          <FeatureCard variants={itemVariants} whileHover={{ y: -10, scale: 1.03, boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)" }}>
            <div>
              <FeatureIcon src={iconMentorship} alt="Mentorship" />
              <FeatureTitle>Mentorship Network</FeatureTitle>
              <FeatureText>Connect with senior students and alumni for guidance and career advice.</FeatureText>
            </div>
            <LearnMoreButton to="/features">Learn More</LearnMoreButton>
          </FeatureCard>

        </FeaturesGrid>
      </FeaturesSection>
    </PageWrapper>
  );
};

export default HomePage;