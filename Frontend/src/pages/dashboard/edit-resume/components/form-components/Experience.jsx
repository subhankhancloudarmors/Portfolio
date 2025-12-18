import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoaderCircle, Trash2 } from "lucide-react";
import RichTextEditor from "@/components/custom/RichTextEditor";
import { useDispatch } from "react-redux";
import { addResumeData } from "@/features/resume/resumeFeatures";
import { useParams } from "react-router-dom";
import { updateThisResume } from "@/Services/resumeAPI";
import { toast } from "sonner";
import { motion } from "framer-motion";

const formFields = {
  title: "",
  companyName: "",
  city: "",
  state: "",
  startDate: "",
  endDate: "",
  currentlyWorking: "",
  workSummary: "",
};

function Experience({ resumeInfo, enanbledNext, enanbledPrev }) {
  const [experienceList, setExperienceList] = useState(resumeInfo?.experience || []);
  const [loading, setLoading] = useState(false);
  const { resume_id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(addResumeData({ ...resumeInfo, experience: experienceList }));
  }, [experienceList]);

  const addExperience = () => setExperienceList([...experienceList, formFields]);
  const removeExperience = (index) => setExperienceList(experienceList.filter((_, i) => i !== index));

  const handleChange = (e, index) => {
    enanbledNext(false);
    enanbledPrev(false);
    const { name, value } = e.target;
    const list = [...experienceList];
    list[index] = { ...list[index], [name]: value };
    setExperienceList(list);
  };

  const handleRichTextEditor = (value, name, index) => {
    const list = [...experienceList];
    list[index] = { ...list[index], [name]: value };
    setExperienceList(list);
  };

  const onSave = async () => {
    setLoading(true);
    const data = { data: { experience: experienceList } };
    if (resume_id) {
      try {
        await updateThisResume(resume_id, data);
        toast("Resume Updated", "success");
      } catch (error) {
        toast(`Error updating resume: ${error.message}`, "error");
      } finally {
        enanbledNext(true);
        enanbledPrev(true);
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex justify-center p-6" style={{ backgroundColor: "#EBF4DD" }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl backdrop-blur-lg bg-white/60 border border-white/30 rounded-2xl shadow-2xl p-6 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">Experience</h2>
        <p className="text-center text-gray-600">Add your previous job experience</p>

        {experienceList.map((experience, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white/80 p-5 rounded-xl shadow-md border border-gray-200 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-gray-700">Experience {index + 1}</h3>
              <Button
                variant="outline"
                className="text-red-500 hover:bg-red-100 transition"
                onClick={() => removeExperience(index)}
              >
                <Trash2 />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <AnimatedInput
                label="Position Title"
                value={experience.title}
                onChange={(e) => handleChange(e, index)}
                name="title"
              />
              <AnimatedInput
                label="Company Name"
                value={experience.companyName}
                onChange={(e) => handleChange(e, index)}
                name="companyName"
              />
              <AnimatedInput
                label="City"
                value={experience.city}
                onChange={(e) => handleChange(e, index)}
                name="city"
              />
              <AnimatedInput
                label="State"
                value={experience.state}
                onChange={(e) => handleChange(e, index)}
                name="state"
              />
              <AnimatedInput
                label="Start Date"
                type="date"
                value={experience.startDate}
                onChange={(e) => handleChange(e, index)}
                name="startDate"
              />
              <AnimatedInput
                label="End Date"
                type="date"
                value={experience.endDate}
                onChange={(e) => handleChange(e, index)}
                name="endDate"
              />
              <div className="col-span-2">
                <RichTextEditor
                  index={index}
                  defaultValue={experience.workSummary}
                  onRichTextEditorChange={(event) =>
                    handleRichTextEditor(event, "workSummary", index)
                  }
                  resumeInfo={resumeInfo}
                />
              </div>
            </div>
          </motion.div>
        ))}

        <div className="flex justify-between mt-4">
          <Button
            variant="outline"
            onClick={addExperience}
            className="text-primary hover:bg-primary/10 transition"
          >
            + Add {resumeInfo?.experience?.length > 0 ? "more" : ""} Experience
          </Button>
          <Button
            onClick={onSave}
            className="bg-gradient-to-r from-green-400 to-green-500 text-white hover:scale-105 transition transform flex items-center gap-2"
            disabled={loading}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Save"}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

const AnimatedInput = ({ label, ...props }) => (
  <motion.div
    whileFocus={{ scale: 1.02 }}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col"
  >
    <label className="text-gray-800/90 mb-1 font-medium">{label}</label>
    <Input {...props} className="bg-white/80 placeholder-gray-400 focus:ring-2 focus:ring-green-300 rounded-md" />
  </motion.div>
);

export default Experience;
