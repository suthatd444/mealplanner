// src/components/MultiStepForm.js
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { initFetchUserinfo, initInsertUserinfo, updateField } from '@/redux/slice/formSlice';
import ProgressBar from '@/Components/ProgressBar';
import { step1ValidationSchema, step2ValidationSchema, step3ValidationSchema } from '@/form-validations/validationSchemas';
import { useNavigate } from "react-router-dom";

const validateSchema = (step) => {
  switch (step) {
    case 1:
      return step1ValidationSchema;
    case 2:
      return step2ValidationSchema;
    case 3:
      return step3ValidationSchema;
    default:
      return step1ValidationSchema;
  }
};
const MultiStepForm = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);
  const formData = useSelector((state) => state.meal_form);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(initFetchUserinfo({ user_id: user.id }))
  }, [])
  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateField({ name, value }));
  };

  const handleCheckboxChange = (e) => {
    const { value } = e.target;
    dispatch(updateField({ name: 'fitnessGoals', value }));
  };

  const nextStep = async () => {
    try {
      const schema = validateSchema(step);
      await schema.validate(formData.form_values, { abortEarly: false });
      setStep(step + 1);
    } catch (validationErrors) {
      const formattedErrors = validationErrors.inner.reduce((acc, error) => {
        acc[error.path] = error.message;
        return acc;
      }, {});
      console.log("validationErrors", validationErrors.inner)
      setErrors(formattedErrors);
    }
  }
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formdata = { ...formData.form_values, user_id: user.id }
    dispatch(initInsertUserinfo(formdata)).unwrap().then(()=>{
      navigate("/meal")
    })

  }
  return (
    <div className="max-w-sm mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-white text-center">Bio data</h2>
      <ProgressBar step={step} totalSteps={4} />
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Personal Information</h3>
            <div className="mb-5">
              <label htmlFor="age" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.form_values.age}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              />
              {errors.age && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.age}</p>}

            </div>
            <div className="mb-5">
              <label htmlFor="gender" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Gender</label>
              <select
                id="gender"
                name="gender"
                value={formData.form_values.gender}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.gender}</p>}
            </div>
            <div className="mb-5">
              <label htmlFor="height" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Height (cm)</label>
              <input
                type="number"
                id="height"
                name="height"
                value={formData.form_values.height}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              />
              {errors.height && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.height}</p>}

            </div>
            <div className="mb-5">
              <label htmlFor="weight" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Weight (kg)</label>
              <input
                type="number"
                id="weight"
                name="weight"
                value={formData.form_values.weight}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              />
              {errors.weight && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.weight}</p>}

            </div>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={nextStep}
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Lifestyle Information</h3>
            <div className="mb-5">
              <label htmlFor="occupationType" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Occupation Type</label>
              <select
                id="occupationType"
                name="occupationType"
                value={formData.form_values.occupationType}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              >
                <option value="">Select Occupation</option>
                <option value="sedentary">Sedentary</option>
                <option value="moderately active">Moderately Active</option>
                <option value="highly active">Highly Active</option>
              </select>
              {errors.occupationType && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.occupationType}</p>}

            </div>
            <div className="mb-5">
              <label htmlFor="physicalActivity" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Physical Activity Level</label>
              <select
                id="physicalActivity"
                name="physicalActivity"
                value={formData.form_values.physicalActivity}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              >
                <option value="">Select Activity Level</option>
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </select>
              {errors.physicalActivity && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.physicalActivity}</p>}

            </div>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={prevStep}
                className="text-white bg-gray-500 hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={nextStep}
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Fitness Goals</h3>
            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Select Your Fitness Goals:</label>
              <div className="space-y-2">
                {['Weight Loss', 'Muscle Gain', 'Maintenance', 'Endurance', 'Flexibility'].map((goal) => (
                  <div key={goal} className="flex items-center">
                    <input
                      type="checkbox"
                      id={goal}
                      name="fitnessGoals"
                      value={goal.toLowerCase()}
                      checked={formData.form_values.fitnessGoals.includes(goal.toLowerCase())}
                      onChange={handleCheckboxChange}
                      className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
                    />
                    {errors.fitnessGoals && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.fitnessGoals}</p>}
                    <label htmlFor={goal} className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                      {goal}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={prevStep}
                className="text-white bg-gray-500 hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={nextStep}
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Final Step</h3>
            <p className='text-white'>
              <pre>
                Age : {formData.form_values.age} <br />
                Gender : {formData.form_values.gender} <br />
                height : {formData.form_values.height} <br />
                weight : {formData.form_values.weight} <br />
                occupationType : {formData.form_values.occupationType} <br />
                physicalActivity : {formData.form_values.physicalActivity} <br />
                fitnessGoals : {formData.form_values.fitnessGoals.join(', ')}





              </pre>
            </p>
            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={prevStep}
                className="text-white bg-gray-500 hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
              >
                Previous
              </button>
              <button
                type="submit"
                className="text-white bg-green-500 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
              >
               Save & Create meal
              </button>
             
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default MultiStepForm;
