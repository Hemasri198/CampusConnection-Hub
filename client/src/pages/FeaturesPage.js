// client/src/pages/FeaturesPage.js
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

// Import all your icons again for this page
import iconCollaboration from '../assets/icon-collaboration.png';
import iconProjects from '../assets/icon-projects.png';
import iconSkills from '../assets/icon-skills.png';
import iconResources from '../assets/icon-resources.png';
import iconAI from '../assets/icon-ai.png';
import iconMentorship from '../assets/icon-mentorship.png';

// --- Animation Variants ---
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// --- Styled Components ---
const PageWrapper = styled(motion.div)`
  padding: 4rem 8%;
  max-width: 1200px;
  margin: 0 auto;
`;

const PageHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 5rem;
`;

const PageTitle = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const PageSubtitle = styled.p`
  font-size: 1.2rem;
  color: var(--text-secondary-color);
`;

const FeatureSection = styled(motion.section)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4rem;
  margin-bottom: 6rem;

  /* This is a cool trick to alternate the layout */
  &:nth-child(even) {
    flex-direction: row-reverse;
  }

  @media (max-width: 768px) {
    flex-direction: column !important;
    text-align: center;
  }
`;

const FeatureTextContent = styled.div`
  flex: 1;
`;

const FeatureIcon = styled.img`
  height: 48px;
  margin-bottom: 1rem;
`;

const FeatureTitle = styled.h2`
  font-size: 2.2rem;
  margin-bottom: 1rem;
`;

const FeatureDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-secondary-color);
`;

const FeatureImageWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f7faff;
  padding: 3rem;
  border-radius: 20px;
`;

const FeatureDisplayIcon = styled.img`
  max-width: 150px;
`;


const FeaturesPage = () => {
  const features = [
    {
      icon: iconCollaboration,
      title: "Find Teammates",
      description: "Our smart-matching algorithm helps you find the perfect partners for any project. Filter by skills, course, or availability to build your dream team and bring your ideas to life."
    },
    {
      icon: iconProjects,
      title: "Showcase Projects",
      description: "Create a stunning digital portfolio of your work. Document your contributions, link to live demos or code repositories, and get endorsements from teammates to impress recruiters."
    },
    {
      icon: iconSkills,
      title: "Develop Skills",
      description: "Step out of your comfort zone by joining projects that use new technologies. Gain practical experience that complements your coursework and makes you a more valuable candidate."
    },
    {
      icon: iconResources,
      title: "Resource Hub",
      description: "Access a community-driven library of study guides, code snippets, design templates, and useful tools. Share your own resources and contribute to a collective knowledge base."
    },
    {
      icon: iconAI,
      title: "AI-Powered Tools",
      description: "Leverage our integrated AI assistant to supercharge your workflow. Get help brainstorming ideas, summarizing research papers, generating boilerplate code, or debugging tricky problems."
    },
    {
      icon: iconMentorship,
      title: "Mentorship Network",
      description: "Connect with experienced senior students and alumni who have been in your shoes. Get personalized advice on courses, career paths, interview preparation, and navigating university life."
    }
  ];

  return (
    <PageWrapper initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHeader
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <PageTitle>A Powerful Toolkit for Students</PageTitle>
        <PageSubtitle>Everything CampusConnect has to offer, designed to help you succeed.</PageSubtitle>
      </PageHeader>

      {features.map((feature, index) => (
        <FeatureSection
          key={index}
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <FeatureTextContent>
            <FeatureIcon src={feature.icon} />
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
          </FeatureTextContent>
          <FeatureImageWrapper>
            <FeatureDisplayIcon src={feature.icon} />
          </FeatureImageWrapper>
        </FeatureSection>
      ))}
    </PageWrapper>
  );
};

export default FeaturesPage;