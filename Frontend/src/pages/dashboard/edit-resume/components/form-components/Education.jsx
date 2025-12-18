import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LoaderCircle } from "lucide-react";
import { useDispatch } from "react-redux";
import { addResumeData } from "@/features/resume/resumeFeatures";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { updateThisResume } from "@/Services/resumeAPI";
import { motion } from "framer-motion";

const formFields = {
  universityName: "",
  degree: "",
  major: "",
  grade: "",
  gradeType: "CGPA",
  startDate: "",
  endDate: "",
  description: "",
};

function Education({ resumeInfo }) {
  const [educationalList, setEducationalList] = React.useState(
    resumeInfo?.education || [{ ...formFields }]
  );
  const { resume_id } = useParams();
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    dispatch(addResumeData({ ...resumeInfo, education: educationalList }));
  }, [educationalList]);

  const AddNewEducation = () => setEducationalList([...educationalList, { ...formFields }]);
  const RemoveEducation = () =>
    setEducationalList((list) => list.slice(0, -1));

  const onSave = async () => {
    if (educationalList.length === 0) {
      return toast("Please add atleast one education", "error");
    }
    setLoading(true);
    const data = { data: { education: educationalList } };
    if (resume_id) {
      try {
        await updateThisResume(resume_id, data);
        toast("Resume Updated", "success");
      } catch (error) {
        toast(error.message, "error");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const list = [...educationalList];
    list[index] = { ...list[index], [name]: value };
    setEducationalList(list);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#EBF4DD" }}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl backdrop-blur-lg bg-white/60 border border-white/30 rounded-2xl shadow-2xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Education
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Add your educational details
        </p>

        {educationalList.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white/80 p-5 rounded-xl border border-gray-200 shadow hover:shadow-lg transition-shadow duration-200 space-y-4"
          >
            <h3 className="text-xl font-semibold text-gray-700">
              Education {index + 1}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatedInput
                label="University Name"
                name="universityName"
                value={item.universityName}
                onChange={(e) => handleChange(e, index)}
                className="col-span-2"
              />
              <AnimatedInput
                label="Degree"
                name="degree"
                value={item.degree}
                onChange={(e) => handleChange(e, index)}
              />
              <AnimatedInput
                label="Major"
                name="major"
                value={item.major}
                onChange={(e) => handleChange(e, index)}
              />
              <AnimatedInput
                label="Start Date"
                name="startDate"
                type="date"
                value={item.startDate}
                onChange={(e) => handleChange(e, index)}
              />
              <AnimatedInput
                label="End Date"
                name="endDate"
                type="date"
                value={item.endDate}
                onChange={(e) => handleChange(e, index)}
              />
              <motion.div className="col-span-2 flex gap-3 items-center">
                <label className="text-gray-700 font-medium">Grade</label>
                <select
                  name="gradeType"
                  value={item.gradeType}
                  onChange={(e) => handleChange(e, index)}
                  className="py-2 px-3 border rounded-md focus:ring focus:ring-green-300"
                >
                  <option value="CGPA">CGPA</option>
                  <option value="GPA">GPA</option>
                  <option value="Percentage">Percentage</option>
                </select>
                <Input
                  name="grade"
                  value={item.grade}
                  onChange={(e) => handleChange(e, index)}
                />
              </motion.div>
              <AnimatedTextarea
                label="Description"
                name="description"
                value={item.description}
                onChange={(e) => handleChange(e, index)}
                className="col-span-2"
              />
            </div>
          </motion.div>
        ))}

        <div className="flex justify-between mt-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={AddNewEducation}
              className="text-primary hover:bg-primary/10"
            >
              + Add More
            </Button>
            <Button
              variant="outline"
              onClick={RemoveEducation}
              className="text-red-500 hover:bg-red-100"
            >
              - Remove
            </Button>
          </div>
          <Button
            disabled={loading}
            onClick={onSave}
            className="bg-gradient-to-r from-green-400 to-green-500 text-white hover:scale-105 transition transform flex items-center gap-2"
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Save"}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

/* Animated Input */
const AnimatedInput = ({ label, ...props }) => (
  <motion.div
    whileFocus={{ scale: 1.02 }}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col"
  >
    <label className="text-gray-800/90 mb-1 font-medium">{label}</label>
    <Input {...props} className="bg-white/80 placeholder-gray-400 focus:ring-2 focus:ring-green-300" />
  </motion.div>
);

/* Animated Textarea */
const AnimatedTextarea = ({ label, ...props }) => (
  <motion.div
    whileFocus={{ scale: 1.02 }}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col"
  >
    <label className="text-gray-800/90 mb-1 font-medium">{label}</label>
    <Textarea {...props} className="bg-white/80 placeholder-gray-400 focus:ring-2 focus:ring-green-300" />
  </motion.div>
);

export default Education;
