// Detail configurations copied 1:1 from the website's [id] pages.
import type { ComponentProps } from 'react';
import { ItemDetail } from '@/components/item-detail';
import { studentJobs, studentInternships, admissions, examResults, cetExams, certificateCourses, bookResources, institutions, governmentSchemes } from '@/data/student-data';
import { scholarships } from '@/data/mock-data';
import { volunteerOpportunities, donationDrives } from '@/data/volunteer-data';

type DetailProps = Omit<ComponentProps<typeof ItemDetail>, 'children'>;

export const DETAILS: Record<string, (id: string) => DetailProps | undefined> = {
  '/student/jobs': (id) => {
    const job = studentJobs.find((j) => j.id === id);
    if (!job) return;
    return {
      backHref: '/student/jobs', backLabel: 'Jobs', title: job.title, badge: job.category,
      trustBadgeType: job.trustBadge, description: job.description, location: job.location,
      fields: [
        { label: 'Organization', value: job.organization },
        { label: 'Category', value: job.category },
        { label: 'Salary', value: job.salaryRange },
        { label: 'Type', value: job.type },
      ],
      listFields: [{ label: 'Skills Required', items: job.skillsRequired }],
    };
  },
  '/student/internships': (id) => {
    const intern = studentInternships.find((i) => i.id === id);
    if (!intern) return;
    return {
      backHref: '/student/internships', backLabel: 'Internships', title: intern.title, badge: intern.category,
      trustBadgeType: intern.trustBadge, description: intern.description, location: intern.location,
      fields: [
        { label: 'Company', value: intern.company },
        { label: 'Category', value: intern.category },
        { label: 'Duration', value: intern.duration },
        { label: 'Stipend', value: intern.stipend },
      ],
      listFields: [{ label: 'Skills Required', items: intern.skillsRequired }],
    };
  },
  '/student/scholarships': (id) => {
    const s = scholarships.find((x) => x.id === id);
    if (!s) return;
    return {
      backHref: '/student/scholarships', backLabel: 'Scholarships', title: s.name, teluguTitle: s.teluguName,
      badge: s.category, trustBadgeType: s.trustBadge, description: `${s.amount}`, date: `Deadline: ${s.deadline}`,
      fields: [
        { label: 'Provider', value: s.provider },
        { label: 'Category', value: s.category },
        { label: 'Amount', value: s.amount },
        { label: 'Deadline', value: s.deadline },
      ],
      listFields: [{ label: 'Eligibility Criteria', items: s.eligibility }],
      officialUrl: s.applyUrl, actionLabel: 'Apply Now', actionHref: s.applyUrl,
    };
  },
  '/student/admissions': (id) => {
    const a = admissions.find((x) => x.id === id);
    if (!a) return;
    return {
      backHref: '/student/admissions', backLabel: 'Admissions', title: a.title, teluguTitle: a.teluguTitle,
      badge: a.category, trustBadgeType: a.trustBadge, description: a.description, location: a.location,
      date: `Deadline: ${a.deadline}`,
      fields: [
        { label: 'Institution', value: a.institution },
        { label: 'Category', value: a.category },
        { label: 'Location', value: a.location },
        { label: 'Deadline', value: a.deadline },
      ],
      officialUrl: a.officialUrl, actionLabel: 'Apply / Official Site', actionHref: a.officialUrl,
    };
  },
  '/student/exam-results': (id) => {
    const r = examResults.find((x) => x.id === id);
    if (!r) return;
    return {
      backHref: '/student/exam-results', backLabel: 'Exam Results', title: r.examName, teluguTitle: r.teluguName,
      badge: r.category, trustBadgeType: r.trustBadge, description: r.board,
      fields: [
        { label: 'Board', value: r.board },
        { label: 'Category', value: r.category },
        { label: 'Result Date', value: r.resultDate },
        { label: 'Status', value: r.status === 'announced' ? 'Announced' : 'Expected Soon' },
      ],
      officialUrl: r.url, actionLabel: 'Check Result', actionHref: r.url,
    };
  },
  '/student/exams-cets': (id) => {
    const c = cetExams.find((x) => x.id === id);
    if (!c) return;
    return {
      backHref: '/student/exams-cets', backLabel: 'Exams & CETs', title: c.name, teluguTitle: c.teluguName,
      badge: c.category, trustBadgeType: c.trustBadge, description: c.description,
      fields: [
        { label: 'Full Name', value: c.fullName },
        { label: 'Conducting Body', value: c.conductingBody },
        { label: 'Category', value: c.category },
        { label: 'Application Dates', value: c.applicationDates },
        { label: 'Exam Date', value: c.examDate },
        { label: 'Results Date', value: c.resultsDate },
      ],
      officialUrl: c.officialUrl, actionLabel: 'Apply / Official Site', actionHref: c.officialUrl,
    };
  },
  '/student/certificate-courses': (id) => {
    const c = certificateCourses.find((x) => x.id === id);
    if (!c) return;
    return {
      backHref: '/student/certificate-courses', backLabel: 'Certificate Courses', title: c.title, badge: c.category,
      trustBadgeType: c.trustBadge, description: c.description,
      fields: [
        { label: 'Provider', value: c.provider },
        { label: 'Category', value: c.category },
        { label: 'Duration', value: c.duration },
        { label: 'Mode', value: c.mode },
        { label: 'Certification', value: c.certification },
      ],
      officialUrl: c.officialUrl, actionLabel: 'Enroll Now', actionHref: c.officialUrl,
    };
  },
  '/student/books': (id) => {
    const b = bookResources.find((x) => x.id === id);
    if (!b) return;
    return {
      backHref: '/student/books', backLabel: 'Books & PDFs', title: b.title, badge: b.category,
      trustBadgeType: b.trustBadge, description: b.description,
      fields: [
        { label: 'Author', value: b.author },
        { label: 'Category', value: b.category },
        { label: 'Format', value: b.format },
      ],
      officialUrl: b.downloadUrl, actionLabel: 'Download', actionHref: b.downloadUrl,
    };
  },
  '/student/institutions': (id) => {
    const inst = institutions.find((x) => x.id === id);
    if (!inst) return;
    return {
      backHref: '/student/institutions', backLabel: 'Institutions', title: inst.name, teluguTitle: inst.teluguName,
      badge: inst.category, trustBadgeType: inst.trustBadge, description: inst.description, location: inst.location,
      phone: inst.contact,
      fields: [
        { label: 'Category', value: inst.category },
        { label: 'Location', value: inst.location },
        { label: 'Contact', value: inst.contact },
      ],
      officialUrl: inst.website, actionLabel: 'Visit Website', actionHref: inst.website,
    };
  },
  '/student/government-schemes': (id) => {
    const s = governmentSchemes.find((x) => x.id === id);
    if (!s) return;
    return {
      backHref: '/student/government-schemes', backLabel: 'Government Schemes', title: s.title, teluguTitle: s.teluguTitle,
      badge: s.category, trustBadgeType: s.trustBadge, description: s.description,
      fields: [
        { label: 'Department', value: s.department },
        { label: 'Category', value: s.category },
        { label: 'Benefits', value: s.benefits },
      ],
      listFields: [{ label: 'Eligibility Criteria', items: s.eligibility }],
      officialUrl: s.officialUrl, actionLabel: 'Apply / Official Site', actionHref: s.officialUrl,
    };
  },
  '/volunteer/opportunities': (id) => {
    const v = volunteerOpportunities.find((x) => x.id === id);
    if (!v) return;
    return {
      backHref: '/volunteer/opportunities', backLabel: 'Volunteer Opportunities', title: v.title, badge: v.cause,
      trustBadgeType: v.trustBadge, description: v.description, location: v.location, phone: v.contactPhone,
      fields: [
        { label: 'Organization', value: v.organization },
        { label: 'Cause', value: v.cause },
        { label: 'Commitment', value: v.commitment },
      ],
      listFields: [{ label: 'Skills Needed', items: v.skillsNeeded }],
    };
  },
  '/volunteer/donation-drives': (id) => {
    const d = donationDrives.find((x) => x.id === id);
    if (!d) return;
    return {
      backHref: '/volunteer/donation-drives', backLabel: 'Donation Drives', title: d.title, teluguTitle: d.teluguTitle,
      badge: d.category, trustBadgeType: d.trustBadge, description: d.description, location: d.location,
      date: d.date, phone: d.contactPhone,
      fields: [
        { label: 'Organization', value: d.organization },
        { label: 'Category', value: d.category },
        { label: 'Date', value: d.date },
      ],
      listFields: [{ label: 'Items Needed', items: d.itemsNeeded }],
    };
  },
};
