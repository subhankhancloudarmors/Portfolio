import React from "react";
import { useDispatch } from "react-redux";
import { addResumeData } from "@/features/resume/resumeFeatures";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useParams } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { updateThisResume } from "@/Services/resumeAPI";
import { motion } from "framer-motion";

function PersonalDetails({ resumeInfo, enanbledNext }) {
  const { resume_id } = useParams();
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    firstName: resumeInfo?.firstName || "",
    lastName: resumeInfo?.lastName || "",
    jobTitle: resumeInfo?.jobTitle || "",
    address: resumeInfo?.address || "",
    phone: resumeInfo?.phone || "",
    email: resumeInfo?.email || "",
  });

  const handleInputChange = (e) => {
    enanbledNext(false);
    dispatch(
      addResumeData({
        ...resumeInfo,
        [e.target.name]: e.target.value,
      })
    );
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const onSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = { data: { ...formData } };

    if (resume_id) {
      try {
        await updateThisResume(resume_id, data);
        toast("Resume Updated", "success");
      } catch (error) {
        toast(error.message, "error");
      } finally {
        enanbledNext(true);
        setLoading(false);
      }
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#EBF4DD" }}
    >
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg backdrop-blur-lg bg-white/60 border border-white/30 rounded-2xl shadow-2xl p-8"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Personal Details
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Fill out your basic information to get started
        </p>

        <form onSubmit={onSave}>
          <div className="grid grid-cols-2 gap-4">
            <AnimatedInput
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
            <AnimatedInput
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              required
            />
            <div className="col-span-2">
              <AnimatedInput
                label="Job Title"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-span-2">
              <AnimatedInput
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </div>
            <AnimatedInput
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />
            <AnimatedInput
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="mt-6 flex justify-end">
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-green-400 to-green-500 text-white hover:scale-105 transition transform"
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Save"}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

/* ---------------- Animated Input ---------------- */
const AnimatedInput = ({ label, ...props }) => {
  return (
    <motion.div
      whileFocus={{ scale: 1.02 }}
      className="flex flex-col"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <label className="text-gray-800/90 mb-1 font-medium">{label}</label>
      <Input
        {...props}
        className="bg-white/80 placeholder-gray-400 focus:ring-2 focus:ring-green-300"
      />
    </motion.div>
  );
};

export default PersonalDetails;
