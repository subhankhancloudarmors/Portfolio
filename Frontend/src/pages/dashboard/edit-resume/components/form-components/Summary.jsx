import React, { useState } from "react";
import { Sparkles, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useDispatch } from "react-redux";
import { addResumeData } from "@/features/resume/resumeFeatures";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { AIChatSession } from "@/Services/AiModel";
import { updateThisResume } from "@/Services/resumeAPI";
import { motion } from "framer-motion";

const prompt =
  "Job Title: {jobTitle} , Depends on job title give me list of  summery for 3 experience level, Mid Level and Freasher level in 3 -4 lines in array format, With summery and experience_level Field in JSON Format";

function Summary({ resumeInfo, enanbledNext, enanbledPrev }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(resumeInfo?.summary || "");
  const [aiGeneratedSummeryList, setAiGenerateSummeryList] = useState(null);
  const { resume_id } = useParams();

  const handleInputChange = (e) => {
    enanbledNext(false);
    enanbledPrev(false);
    dispatch(addResumeData({ ...resumeInfo, [e.target.name]: e.target.value }));
    setSummary(e.target.value);
  };

  const onSave = (e) => {
    e.preventDefault();
    setLoading(true);
    const data = { data: { summary } };
    if (resume_id) {
      updateThisResume(resume_id, data)
        .then(() => toast("Resume Updated", "success"))
        .catch((error) => toast(error.message, "error"))
        .finally(() => {
          enanbledNext(true);
          enanbledPrev(true);
          setLoading(false);
        });
    }
  };

  const setSummery = (summary) => {
    dispatch(addResumeData({ ...resumeInfo, summary }));
    setSummary(summary);
  };

  const GenerateSummeryFromAI = async () => {
    setLoading(true);
    if (!resumeInfo?.jobTitle) {
      toast("Please Add Job Title");
      setLoading(false);
      return;
    }
    const PROMPT = prompt.replace("{jobTitle}", resumeInfo?.jobTitle);
    try {
      const result = await AIChatSession.sendMessage(PROMPT);
      setAiGenerateSummeryList(JSON.parse(result.response.text()));
      toast("Summary Generated", "success");
    } catch (error) {
      toast(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#EBF4DD" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl backdrop-blur-lg bg-white/60 border border-white/30 rounded-2xl shadow-2xl p-8"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Summary
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Add summary for your job title
        </p>

        <form onSubmit={onSave}>
          <div className="flex justify-between items-end mb-3">
            <label className="text-gray-800 font-medium">Add Summary</label>
            <Button
              variant="outline"
              onClick={GenerateSummeryFromAI}
              type="button"
              size="sm"
              className="border-green-400 text-green-600 flex gap-2 hover:scale-105 transition transform"
            >
              <Sparkles className="h-4 w-4" /> Generate from AI
            </Button>
          </div>
          <Textarea
            name="summary"
            required
            value={summary}
            onChange={handleInputChange}
            className="bg-white/80 placeholder-gray-400 focus:ring-2 focus:ring-green-300 mb-4"
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-green-400 to-green-500 text-white hover:scale-105 transition transform"
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Save"}
            </Button>
          </div>
        </form>

        {aiGeneratedSummeryList && (
          <div className="mt-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Suggestions</h2>
            <div className="space-y-4">
              {aiGeneratedSummeryList.map((item, index) => (
                <motion.div
                  key={index}
                  onClick={() => {
                    enanbledNext(false);
                    enanbledPrev(false);
                    setSummery(item.summary);
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-5 bg-white/70 rounded-lg shadow-md cursor-pointer border border-green-200 transition"
                >
                  <h3 className="font-bold text-green-700 mb-1">
                    Level: {item.experience_level}
                  </h3>
                  <p className="text-gray-800">{item.summary}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default Summary;
