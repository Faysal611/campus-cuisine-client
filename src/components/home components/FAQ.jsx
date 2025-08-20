import React from 'react';
import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography,
    Container,
    Box
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { FaQuestionCircle } from 'react-icons/fa';
import { Fade } from 'react-awesome-reveal';

const faqData = [
    {
        question: "What is the purpose of this Hostel Management system?",
        answer: "This system helps university administrators manage student meals and food reviews, making hostel operations more efficient."
    },
    {
        question: "Who can use this system?",
        answer: "Both students and administrators. Students can log in, view meals, and write reviews, while admins manage meals and moderate reviews."
    },
    {
        question: "Can students delete their reviews?",
        answer: "Yes, students can edit or delete their own meal reviews through the student portal."
    },
    {
        question: "What technologies are used in this project?",
        answer: "The system is built using the MERN stack: MongoDB, Express.js, React.js, and Node.js."
    },
    {
        question: "Is the system mobile-friendly?",
        answer: "Yes, the front-end is responsive and optimized for mobile, tablet, and desktop views."
    }
];

const FAQ = () => {
    return (
        <Fade triggerOnce delay={50}>
            <div className='my-30 relative left-4 max-sm:left-0'>
                <Container sx={{ my: 6, maxWidth: "700px" }}>
                    <Typography variant="h4" align="center" gutterBottom color="#034f39" fontWeight="bold">
                        <FaQuestionCircle style={{ marginRight: '10px' }} />
                        Frequently Asked Questions
                    </Typography>
                    <Box mt={4}>
                        {faqData.map((item, index) => (
                            <Accordion key={index} sx={{ mb: 2 }}>
                                <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls={`faq-content-${index}`} id={`faq-header-${index}`}>
                                    <Typography fontWeight="bold">{item.question}</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography>{item.answer}</Typography>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>
                </Container>
            </div>
        </Fade>
    );
};

export default FAQ;
