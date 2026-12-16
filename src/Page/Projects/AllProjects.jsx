import React from "react";
import Projects from "./Projects";
import usePageMeta from "../../hooks/usePageMeta";

const AllProjects = () => {
  usePageMeta({
    title: "প্রজেক্ট ও কেস স্টাডি",
    description:
      "FinTech, EdTech, স্পোর্টস, ইমিগ্রেশন, মিডিয়া ও ই-কমার্সে সোহাগ হোসেনের প্রোডাকশন প্ল্যাটফর্ম, এবং রিয়েল এস্টেট, স্বাস্থ্য, অটোমেশন ও AI-এর কনসেপ্ট সমাধান।",
    path: "/projects",
  });
  return <Projects showAllProjects />;
};

export default AllProjects;
