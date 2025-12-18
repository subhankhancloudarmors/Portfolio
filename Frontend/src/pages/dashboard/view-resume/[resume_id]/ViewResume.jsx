import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getResumeData } from "@/Services/resumeAPI";
import ResumePreview from "../../edit-resume/components/PreviewPage";
import { useDispatch } from "react-redux";
import { addResumeData } from "@/features/resume/resumeFeatures";
import { RWebShare } from "react-web-share";
import { toast } from "sonner";
import { motion } from "framer-motion";

function ViewResume() {
  const [resumeInfo, setResumeInfo] = React.useState({});
  const { resume_id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    fetchResumeInfo();
  }, []);

  const fetchResumeInfo = async () => {
    try {
      const response = await getResumeData(resume_id);
      setResumeInfo(response.data);
      dispatch(addResumeData(response.data));
    } catch (error) {
      console.error("Error fetching resume info:", error);
    }
  };

  const handleDownload = () => window.print();

  return (
    <div className="flex flex-col items-center bg-gray-50 min-h-screen py-10">
      <motion.div
        className="w-full max-w-5xl mx-auto p-6 rounded-2xl shadow-lg bg-gradient-to-r from-green-50 to-green-100 mb-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-center text-3xl font-bold text-gray-800 mb-2">
          🎉 Congrats! Your AI-generated Resume is Ready!
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Now you can download your resume or share the unique URL with friends and family.
        </p>
        <div className="flex justify-center gap-4">
          <Button
            onClick={handleDownload}
            className="bg-gradient-to-r from-green-400 to-green-500 text-white hover:scale-105 transition transform"
          >
            Download
          </Button>

          <RWebShare
            data={{
              text: "Check out my resume!",
              url: `${import.meta.env.VITE_BASE_URL}/dashboard/view-resume/${resume_id}`,
              title: "My Resume",
            }}
            onClick={() => toast("Resume Shared Successfully")}
          >
            <Button className="bg-gradient-to-r from-blue-400 to-blue-500 text-white hover:scale-105 transition transform">
              Share
            </Button>
          </RWebShare>
        </div>
      </motion.div>

      <motion.div
        className="bg-white rounded-2xl shadow-xl p-8 w-[210mm] h-[297mm] print-area"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <ResumePreview />
      </motion.div>
    </div>
  );
}

export default ViewResume;
