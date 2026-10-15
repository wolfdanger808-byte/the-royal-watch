'use client';

import React from 'react';
import { useStore, AppView } from '@/lib/store';
import { ShieldCheck, ArrowLeft, Truck, RotateCcw, Lock, FileText } from 'lucide-react';

export default function PolicyView() {
  const { activeView, setActiveView } = useStore();

  const getPolicyContent = () => {
    switch (activeView) {
      case 'shipping-policy':
        return {
          icon: Truck,
          title: 'White-Glove Shipping & Armored Delivery Policy',
          subtitle: 'High-security transport protocols, transit insurance, and international customs clearance.',
          sections: [
            {
              heading: '1. Armored & Insured Transit Protocols',
              body: 'All timepieces consigned by THE ROYAL WATCH are transported in tamper-evident sealed security vaults with 100% full replacement value marine cargo insurance. We collaborate exclusively with tier-one high-value couriers including Malca-Amit, Ferrari Group, and priority white-glove logistics services.'
            },
            {
              heading: '2. Delivery Thresholds & Costs',
              body: 'Complimentary high-security armored delivery is extended to all orders with a total value equal to or exceeding $5,000 USD (or equivalent in Pakistani Rupees). For allocations below this threshold, a flat insured courier fee of $150 USD is applied.'
            },
            {
              heading: '3. Handover & Identification Verification',
              body: 'To protect our clientele, timepieces will only be handed over to the named recipient upon physical presentation of valid government-issued photographic identification (Passport, National CNIC, or Driving License) and completion of an electronic chain-of-custody sign-off.'
            },
            {
              heading: '4. Domestic Delivery within Pakistan',
              body: 'For our esteemed patrons in Pakistan, deliveries to Karachi, Lahore, Islamabad, Rawalpindi, and Peshawar are expedited through private armored escorts within 48 to 72 hours following chronometric testing.'
            }
          ]
        };

      case 'returns-policy':
        return {
          icon: RotateCcw,
          title: '14-Day Vault Return & Refund Policy',
          subtitle: 'Unconditional peace of mind with full inspection privilege.',
          sections: [
            {
              heading: '1. 14-Day Inspection Period',
              body: 'We want you to be entirely captivated by your chosen timepiece. Patrons enjoy a 14-day vault return window starting from the recorded time of courier delivery.'
            },
            {
              heading: '2. Condition Standards',
              body: 'To be eligible for a full refund or exchange, the timepiece must remain in pristine, unworn condition with all original serialized security tags, plastics, presentation boxes, and manufacturer warranty booklets completely intact.'
            },
            {
              heading: '3. Inspection & Refund Timeline',
              body: 'Upon receipt at our Swiss or regional custodial vault, our master horologists verify serial identifiers and chronometer performance within 2 business days. Approved refunds are credited directly to the original payment source or via interbank wire.'
            }
          ]
        };

      case 'privacy-policy':
        return {
          icon: Lock,
          title: 'Privacy Policy & Confidential Client Records',
          subtitle: 'Swiss banking confidentiality applied to your luxury horology acquisitions.',
          sections: [
            {
              heading: '1. Discretion & Data Protection',
              body: 'THE ROYAL WATCH operates under strict European GDPR and Swiss privacy confidentiality standards. We never sell, monetize, or publicly disclose client acquisition records, collection portfolios, or personal contact details.'
            },
            {
              heading: '2. Payment Security',
              body: 'Card transactions are processed through 256-bit encrypted, PCI-DSS compliant secure gateways. Raw payment credentials are never stored on our web servers.'
            },
            {
              heading: '3. Archival Removal',
              body: 'Patrons may request complete archival removal of their order history or contact data at any time by contacting our privacy compliance director at compliance@theroyalwatch.com.'
            }
          ]
        };

      case 'terms-policy':
      default:
        return {
          icon: FileText,
          title: 'Terms & Conditions of Consignment',
          subtitle: 'Legal framework governing acquisitions, certifications, and warranties.',
          sections: [
            {
              heading: '1. Authenticity Warranty',
              body: 'Every timepiece sold by THE ROYAL WATCH is guaranteed 100% authentic. In the improbable event an independent manufacturer service center disputes provenance, we provide an immediate 100% lifetime refund.'
            },
            {
              heading: '2. 5-Year Royal Mechanical Warranty',
              body: 'Our mechanical warranty covers internal movement performance, escapement rate accuracy, and power reserve integrity for 60 months from acquisition date.'
            },
            {
              heading: '3. Intellectual Property Disclaimer',
              body: 'Rolex, Patek Philippe, Audemars Piguet, Omega, Cartier, Vacheron Constantin, and other registered brand names remain the trademarked property of their respective manufactures. THE ROYAL WATCH operates as an independent horology agency and certified pre-owned authority.'
            }
          ]
        };
    }
  };

  const policy = getPolicyContent();
  const Icon = policy.icon;

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-16 border-b border-stone-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <button
          onClick={() => {
            setActiveView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </button>

        <div className="bg-stone-950 border border-stone-800 p-8 sm:p-12 rounded-sm space-y-8">
          <div>
            <div className="w-12 h-12 rounded-sm bg-stone-900 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4">
              <Icon className="w-6 h-6" />
            </div>
            <h1 className="font-royal text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {policy.title}
            </h1>
            <p className="text-xs text-stone-400 mt-2">
              {policy.subtitle}
            </p>
          </div>

          <div className="space-y-6 pt-6 border-t border-stone-800 text-xs sm:text-sm text-stone-300 leading-relaxed font-light">
            {policy.sections.map((sec, idx) => (
              <div key={idx} className="space-y-2">
                <h2 className="font-royal font-bold text-white text-base">
                  {sec.heading}
                </h2>
                <p className="text-stone-400 leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-stone-500">
            <div>Last Updated: October 2026 · Official Legal Document</div>
            <button
              onClick={() => {
                setActiveView('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-amber-400 hover:text-amber-300 font-semibold"
            >
              Contact Legal & Concierge Desk →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
