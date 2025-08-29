"use client"
import React, { useState, useRef } from 'react';

// SVG Icon Components
const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 0118-8.618c0-1.02-.124-2.008-.352-2.952z" />
  </svg>
);
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const DocumentCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);
const LocationMarkerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
const UserIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>);
const MailIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>);
const PhoneIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>);
const OfficeBuildingIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m-1 4h1m6-4h1m-1 4h1m0-8h1m-1 4h1m-1 4h1" /></svg>);
const CheckCircleIcon = ({className}) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);

export default function App() {
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '', companyName: ''
    });
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState(null);
    const formRef = useRef(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
        if (submissionError) {
            setSubmissionError(null);
        }
    };

    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmissionError(null);

        // Replace this URL with your Google Apps Script Web App URL
        const SPREADSHEET_API_URL = 'https://script.google.com/macros/s/AKfycbyBS7D_AhmWg11GwQSWHpyx3AmV6GFeFVGsQoBHlzY9Lhu0Nfa2hdoLc6bIseORHtAk/exec';

        try {
            const response = await fetch(SPREADSHEET_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'text/plain;charset=utf-8', // Required for Google Apps Script
                },
                body: JSON.stringify(formData), // Send the form data directly
            });
            
            const result = await response.json();

            if (result.result !== 'success') {
                throw new Error(result.error || 'The script returned an error.');
            }

            // On successful submission
            setFormSubmitted(true);
            setTimeout(() => {
                setFormData({ firstName: '', lastName: '', email: '', phone: '', companyName: '' });
                setFormSubmitted(false);
            }, 5000);

        } catch (error) {
            console.error('Submission Error:', error);
            setSubmissionError('There was an error submitting your request. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-gray-50 font-sans text-gray-800">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md sticky top-0 z-20 shadow-sm">
                <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-gray-900 tracking-wider">PCL<span className="text-teal-500">n</span>XAI</h1>
                </div>
            </header>

            <main>
                {/* Section 1: Hero with Form */}
                <section
                    ref={formRef}
                    className="relative bg-cover bg-center py-10 md:py-18"
                    style={{ backgroundImage: "url('/hero2..jpg')" }}
                >
                    <div className="absolute inset-0"></div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                            {/* Left: Hero Content */}
                            <div className="w-full lg:w-3/5 text-center lg:text-left">
                                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900" style={{textShadow: '0px 1px 3px rgba(0,0,0,0.1)'}}>
                                    Beyond Detection: Stop <span className="text-purple-500">Payroll</span> Leakage at HR Tech
                                </h1>
                                <p className="mt-6 text-lg text-gray-700 max-w-2xl mx-auto lg:mx-0">
                                    Don't just find payroll errors—fix the root cause. PCLnXAI is the only Oracle HCM solution with risk-based prioritization and deep payroll root cause analysis. Join us at the HR Technology Conference & Expo to learn how to prevent payroll leakage before it impacts your bottom line.
                                </p>
                                <div className="mt-8 p-6 bg-white/80 border border-teal-200 rounded-lg shadow-lg text-left">
                                    <p className="text-xl font-bold text-teal-700">Find us at Booth #6414BO</p>
                                    <p className="mt-2 text-md text-gray-700">
                                        <LocationMarkerIcon />
                                        Mandalay Bay, Las Vegas
                                    </p>
                                    <p className="mt-1 text-md text-gray-700 font-medium">September 16-18, 2025</p>
                                </div>
                            </div>
                            
                            {/* Right: Form */}
                            <aside className="w-full lg:w-2/5">
                                <div className="bg-white p-8 rounded-lg shadow-2xl border border-gray-200/50">
                                    {formSubmitted ? (
                                        <div className="text-center py-10 transition-all duration-300 ease-in-out">
                                            <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4"/>
                                            <h3 className="text-2xl font-bold text-gray-900">Thank You!</h3>
                                            <p className="mt-2 text-gray-600">Your demo request is sent. We'll contact you shortly!</p>
                                        </div>
                                    ) : (
                                        <>
                                            <h3 className="text-2xl font-bold text-gray-900 text-center">Secure Your Dedicated Demo</h3>
                                            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                                                <div className="flex flex-col sm:flex-row gap-4">
                                                    <div className="relative w-full"><UserIcon className="pointer-events-none w-5 h-5 absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" /><input type="text" name="firstName" placeholder="First Name*" value={formData.firstName} onChange={handleInputChange} required className="block w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"/></div>
                                                    <div className="relative w-full"><UserIcon className="pointer-events-none w-5 h-5 absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" /><input type="text" name="lastName" placeholder="Last Name*" value={formData.lastName} onChange={handleInputChange} required className="block w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"/></div>
                                                </div>
                                                <div className="relative"><MailIcon className="pointer-events-none w-5 h-5 absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" /><input type="email" name="email" placeholder="Email Address*" value={formData.email} onChange={handleInputChange} required className="block w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"/></div>
                                                <div className="relative"><PhoneIcon className="pointer-events-none w-5 h-5 absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" /><input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} className="block w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"/></div>
                                                <div className="relative"><OfficeBuildingIcon className="pointer-events-none w-5 h-5 absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" /><input type="text" name="companyName" placeholder="Company Name*" value={formData.companyName} onChange={handleInputChange} required className="block w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"/></div>
                                                {submissionError && <p className="text-red-600 text-sm text-center">{submissionError}</p>}
                                                <div className="pt-2">
                                                    <button type="submit" disabled={isSubmitting} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-lg text-lg font-medium text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transform transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                                                        {isSubmitting ? 'Submitting...' : 'Schedule My Demo'}
                                                    </button>
                                                </div>
                                            </form>
                                        </>
                                    )}
                                </div>
                            </aside>
                        </div>
                    </div>
                </section>

                {/* Section 2: Side-by-Side Content */}
                <section className="py-16 md:py-24 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                            {/* Left Column */}
                            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 h-full">
                                <h2 className="text-3xl font-bold text-gray-900">Your <span className="text-purple-500">Payroll</span> Is More Than Just a Number</h2>
                                <p className="mt-6 text-lg text-gray-600">
                                    Payroll errors are costly, not just in dollars, but in trust and time. We tell you <strong className="font-semibold text-gray-800">why it went wrong and how to stop it for good</strong>.
                                </p>
                                <p className="mt-6 text-lg font-semibold text-gray-800">With PCLnXAI, you can:</p>
                                <ul className="mt-4 space-y-6">
                                    <li className="flex items-start"><div className="flex-shrink-0 pt-1"><ShieldCheckIcon /></div><div className="ml-4"><h3 className="text-lg font-semibold text-gray-900">Prevent Over/Under-Payments</h3><p className="text-gray-600">Catch discrepancies before they are processed.</p></div></li>
                                    <li className="flex items-start"><div className="flex-shrink-0 pt-1"><ClockIcon /></div><div className="ml-4"><h3 className="text-lg font-semibold text-gray-900">Fix Issues Faster</h3><p className="text-gray-600">Identify the root cause instantly with our system context.</p></div></li>
                                    <li className="flex items-start"><div className="flex-shrink-0 pt-1"><DocumentCheckIcon /></div><div className="ml-4"><h3 className="text-lg font-semibold text-gray-900">Ensure Audit Readiness</h3><p className="text-gray-600">Get a comprehensive audit trail with all necessary evidence.</p></div></li>
                                </ul>
                            </div>
                            
                            {/* Right Column */}
                             <div className="bg-teal-50 p-8 rounded-lg border border-teal-200 h-full flex flex-col">
                                <h2 className="text-3xl font-bold text-gray-900">Ready to Transform Your <span className="text-purple-500">Payroll</span> Process?</h2>
                                <p className="mt-6 text-lg text-gray-600 flex-grow">
                                    Join the thousands of professionals using PCLxAI to gain control over their payroll. To get dedicated time with our experts and a personalized demo, we highly recommend scheduling a meeting in advance.
                                </p>
                                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                    <button onClick={scrollToForm} className="w-full sm:w-auto text-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 md:py-4 md:text-lg md:px-10 shadow-lg transform transition-transform hover:scale-105">
                                        Schedule a Meeting
                                    </button>
            
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-gray-400">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                    <p>&copy; 2025 PCLnXAI. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

