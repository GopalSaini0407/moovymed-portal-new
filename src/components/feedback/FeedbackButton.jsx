import React, { useState } from "react";
import Model from "../../components/model/Model";
import FeedbackForm from "./FeedbackForm"

export default function FeedbackButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="rounded-md text-blue-600 "
      >
         Feedback
      </button>

      <Model
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedUser(null);
        }}
        size="lg"
        title="Give Feedback"
      >
         <FeedbackForm
          onSubmit={(data) => {
            console.log("Submitted:", data);
            setOpen(false);
          }}
          onCancel={() => setOpen(false)}
        /> 
   
      </Model>
    </>
  );
}
