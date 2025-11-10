import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const Card = () => {
  const { user, token } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    company: '',
    phone: '',
    email: user?.email || '',
    website: '',
    linkedin: '',
    github: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const previewRef = useRef(null);

  useEffect(() => {
    const fetchCardData = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/card');
        if (data && data.name) {
          setFormData(data);
        } else {
          setFormData(prev => ({ ...prev, email: user?.email || '' }));
        }
      } catch (error) {
        console.error('Failed to fetch card data', error);
        setMessage('Failed to load your card data.');
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchCardData();
    else setLoading(false);
  }, [user, token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    // Validate required fields
    if (!formData.name || !formData.name.trim()) {
      setMessage('Failed: Full name is required.');
      return;
    }
    setSaving(true);
    try {
      const { data } = await api.post('/card', formData);
      setFormData(data);
      setMessage('Your card has been saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Failed to save card', error);
      setMessage('Failed to save your card. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const renderInput = (name, label, type = 'text', required = false) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        id={name}
        value={formData[name] || ''}
        onChange={handleChange}
        required={required}
        aria-required={required}
        className={`w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${required ? 'ring-1 ring-red-300' : ''}`}
      />
    </div>
  );

  const downloadPNG = async () => {
    if (!previewRef.current) return;
    try {
      const canvas = await html2canvas(previewRef.current, { backgroundColor: null, scale: 2 });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${formData.name || 'card'}.png`;
      link.click();
    } catch (err) {
      console.error('Failed to generate image', err);
      setMessage('Failed to generate image.');
    }
  };

  const downloadPDF = async () => {
    if (!previewRef.current) return;
    try {
      const canvas = await html2canvas(previewRef.current, { backgroundColor: '#0f172a', scale: 2 });
      const imgData = canvas.toDataURL('image/png');

      // Create an A4 PDF and scale the image to fit while preserving aspect ratio
      const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: canvas.width > canvas.height ? 'l' : 'p' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const imgWidth = imgProps.width;
      const imgHeight = imgProps.height;

      // Convert px to mm (assuming 96dpi): 1 px = 0.264583 mm
      const pxToMm = (px) => px * 0.264583;
      const imgWidthMm = pxToMm(imgWidth);
      const imgHeightMm = pxToMm(imgHeight);

      // Fit image inside page with 20mm margin
      const margin = 10; // mm
      let renderWidth = pageWidth - margin * 2;
      let renderHeight = (imgHeightMm * renderWidth) / imgWidthMm;
      if (renderHeight > pageHeight - margin * 2) {
        renderHeight = pageHeight - margin * 2;
        renderWidth = (imgWidthMm * renderHeight) / imgHeightMm;
      }

      const x = (pageWidth - renderWidth) / 2;
      const y = (pageHeight - renderHeight) / 2;

      pdf.addImage(imgData, 'PNG', x, y, renderWidth, renderHeight);
      pdf.save(`${formData.name || 'card'}.pdf`);
    } catch (err) {
      console.error('Failed to generate PDF', err);
      setMessage('Failed to generate PDF.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <main className="max-w-6xl mx-auto p-6 sm:px-6 lg:px-8">
        {loading ? (
          <p>Loading your card...</p>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="p-6 bg-white rounded-lg shadow-lg border border-gray-100">
              <h3 className="text-lg font-medium leading-6 text-gray-900">Edit Your Card</h3>
              <p className="mt-1 text-sm text-gray-500">Fill in your details to generate your digital card.</p>
              <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
                {renderInput('name', 'Full Name*', 'text', true)}
                {renderInput('title', 'Title (e.g., Software Engineer)')}
                {renderInput('company', 'Company')}
                {renderInput('phone', 'Phone', 'tel')}
                {renderInput('email', 'Email*', 'email')}
                {renderInput('website', 'Website', 'url')}
                {renderInput('linkedin', 'LinkedIn URL', 'url')}
                {renderInput('github', 'GitHub URL', 'url')}

                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                  {message && <p className={`text-sm ${message.includes('Failed') ? 'text-red-600' : 'text-green-600'}`}>{message}</p>}
                </div>
              </form>
            </div>

            <div className="p-6 bg-white rounded-lg shadow-lg border border-gray-100">
              <h3 className="text-lg font-medium leading-6 text-gray-900">Card Preview</h3>
              <div className="flex items-center justify-center p-8 mt-6 border-2 border-gray-200 border-dashed rounded-lg">
                <div className="w-full max-w-sm p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl text-gray-50 transform transition-transform hover:scale-101" ref={previewRef}>
                  <h2 className="text-2xl font-bold text-white">{formData.name || 'Your Name'}</h2>
                  <p className="text-lg font-light text-indigo-300">{formData.title || 'Your Title'}</p>
                  {formData.company && <p className="mt-1 text-gray-300">{formData.company}</p>}
                  <hr className="my-4 border-gray-700" />
                  <div className="space-y-2">
                    {formData.phone && <p className="text-sm">📞 {formData.phone}</p>}
                    {formData.email && <p className="text-sm">✉️ {formData.email}</p>}
                    {formData.website && <p className="text-sm">🌐 {formData.website}</p>}
                    {formData.linkedin && <p className="text-sm">💼 {formData.linkedin}</p>}
                    {formData.github && <p className="text-sm">🐱 {formData.github}</p>}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center space-x-3 justify-center">
                <button onClick={downloadPNG} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 shadow">Download PNG</button>
                <button onClick={downloadPDF} className="px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-md hover:bg-gray-900 shadow">Download PDF</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Card;
