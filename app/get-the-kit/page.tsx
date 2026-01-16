'use client';
import { useState, useEffect } from 'react';
import Head from 'next/head';
import axios from 'axios';
import styles from './SeoStarterPack.module.css'; // convert your CSS into module

import contentMarketingImage from '@/public/images/get-free-kit/content-marketing.webp';
import digitalMarketingImage from '@/public/images/get-free-kit/digital-marketing.webp';
import seoImage from '@/public/images/get-free-kit/seo.webp';
import socialMediaImage from '@/public/images/get-free-kit/social-media.webp';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
}

export default function SeoStarterPack({ searchParams }: { searchParams: any }) {
  const [isModalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [successMessage, setSuccessMessage] = useState('');
  const [zohoAccessToken, setZohoAccessToken] = useState('');
  const [content, setContent] = useState<any>({});
  const source = searchParams?.type || 'type1';



  useEffect(() => {
    const contentData: any = {
      contentMarketing: {
        title: 'Content Marketing',
        image: contentMarketingImage.src,
        alt: 'seo-starter-pack-type1',
        downloadLink: '/Download File - Content Marketing.zip',
      },
      digitalMarketing: {
        title: 'Digital Marketing',
        image: digitalMarketingImage.src,
        alt: 'seo-starter-pack-type2',
        downloadLink: '/Download File - Digital Marketing.zip',
      },
      seo: {
        title: 'SEO',
        image: seoImage.src,
        alt: 'seo-starter-pack-type3',
        downloadLink: '/Download File - SEO.zip',
      },
      socialMedia: {
        title: 'Social Media',
        image: socialMediaImage.src,
        alt: 'seo-starter-pack-type4',
        downloadLink: '/Download File - Social Media.zip',
      },
    };
    setContent(contentData[source] || contentData.contentMarketing);
  }, [source]);


  useEffect(() => {
    axios
      .get('https://api.wisofttechnologies.com/zoho/zoho-api.php?action=get_zoho_access_token')
      .then((res) => setZohoAccessToken(res.data.access_token))
      .catch((err) => console.error('Error fetching Zoho access token:', err));
  }, []);



  const validEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validPhone = (phone: string) => {
    const internationalRe = /^\+?\d{1,4}[\s\(\)-]?\d{1,4}[\s\(\)-]?\d{1,4}[\s\(\)-]?\d{1,4}$/;
    const localRe = /^\(\d{3}\) \d{3}-\d{4}$/;
    const cleaned = phone.replace(/[^\d+]/g, '');
    if (cleaned.length < 6 || cleaned.length > 15) return false;
    return internationalRe.test(phone) || localRe.test(phone);
  };

  const validateForm = () => {
    const newErrors: any = {};
    if (!form.firstName) newErrors.firstName = 'First Name is required.';
    if (!form.lastName) newErrors.lastName = 'Last Name is required.';
    if (!form.email) newErrors.email = 'Email is required.';
    else if (!validEmail(form.email)) newErrors.email = 'Email must be valid.';
    if (!form.phone) newErrors.phone = 'Phone number is required.';
    else if (!validPhone(form.phone)) newErrors.phone = 'Phone number must be valid.';
    if (!form.company) newErrors.company = 'Company Name is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    payload.append('source', source);
    payload.append('zohoAccessToken', zohoAccessToken);

    try {
      await axios.post(
        'https://api.wisofttechnologies.com/zoho/zoho-api.php?action=submit_form',
        payload
      );
      setSuccessMessage('Thank you for your submission!');
      setForm({ firstName: '', lastName: '', email: '', phone: '', company: '' });
      downloadZipFile();
      setTimeout(() => {
        setModalVisible(false);
        setSuccessMessage('');
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Failed to submit the form. Please try again.');
    }
  };

  const downloadZipFile = () => {
    if (content.downloadLink) {
      const a = document.createElement('a');
      a.href = content.downloadLink;
      a.download = content.downloadLink.split('/').pop() || 'download.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const formatKeyName = (str: string) => {

    return str
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (s: string) => s.toUpperCase())
      .trim();
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.imageWrapper} onClick={() => setModalVisible(true)}>
            <img src={content.image} alt={content.alt} />
          </div>
          <div className={styles.ctaWrapper}>
            <button className={styles.primaryBtn} onClick={() => setModalVisible(true)}>
              Get the Kit
            </button>
          </div>
        </div>

        {isModalVisible && (
          <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
              <h2 className={styles.main_title} >Get the Kit</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit();
                }}
              >
                {['firstName', 'lastName', 'email', 'phone', 'company'].map((field) => (
                  <div className={styles.formGroup} key={field}>
                    <label className={styles.lables} htmlFor={field}>{formatKeyName(field)}</label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      id={field}
                      value={(form as any)[field]}
                      onChange={handleChange}
                      className={`${styles.inputs} ${errors[field as keyof FormData] ? styles.invalid : ''}`}
                    />
                    {errors[field as keyof FormData] && (
                      <span className={styles.error}>{errors[field as keyof FormData]}</span>
                    )}
                  </div>
                ))}
                <div className={styles.formButtons}>
                  <button type="submit" className={styles.submitBtn}>
                    Submit
                  </button>
                  <button type="button" className={styles.closeBtn} onClick={() => setModalVisible(false)}>
                    Close
                  </button>
                </div>
              </form>
              {successMessage && <div className={styles.successMessage}>{successMessage}</div>}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
