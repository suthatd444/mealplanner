// src/components/MultiStepForm.js
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {  initInsertMealinfo,updateField } from '@/redux/slice/mealSlice';
import ProgressBar from '@/Components/ProgressBar';
import { step1ValidationSchema, step2ValidationSchema, step3ValidationSchema } from '@/form-validations/mealSchemas';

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
const MealPlanForm = () => {
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);
  const formData = useSelector((state) => state.meal_form);
  console.log("formData",formData)
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  useEffect(() => {
    // dispatch(initFetchUserinfo({ user_id: user.id }))
  }, [])
  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateField({ name, value }));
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
    dispatch(initInsertMealinfo(formdata));
  }
  return (
    <div className="max-w-sm mx-auto">
    <h2 className="text-2xl font-bold mb-4 text-white text-center">Meal Plan Creator</h2>
    <ProgressBar step={step} totalSteps={6} />
    <form onSubmit={handleSubmit}>
  
      {step === 1 && (
        <div>
          <h3 className="text-xl font-semibold mb-4 text-white">Dietary Preferences</h3>
          <div className="mb-5">
            <label htmlFor="dietaryPreferences" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Dietary Preferences</label>
            <select
              id="dietaryPreferences"
              name="dietaryPreferences"
              value={formData.form_values.dietaryPreferences}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            >
              <option value="">Select Preference</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="pescatarian">Pescatarian</option>
              <option value="omnivore">Omnivore</option>
            </select>
            {errors.dietaryPreferences && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.dietaryPreferences}</p>}
          </div>
          <div className="mb-5">
            <label htmlFor="allergies" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Allergies or Intolerances</label>
            <input
              type="text"
              id="allergies"
              name="allergies"
              placeholder="e.g., gluten, dairy"
              value={formData.form_values.allergies}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
            {errors.allergies && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.allergies}</p>}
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
          <h3 className="text-xl font-semibold mb-4 text-white">Meal Preferences & Cooking</h3>
          <div className="mb-5">
            <label htmlFor="mealFrequency" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Number of Meals per Day</label>
            <select
              id="mealFrequency"
              name="mealFrequency"
              value={formData.form_values.mealFrequency}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            >
              <option value="">Select Number</option>
              <option value="3">3 meals</option>
              <option value="4">4 meals</option>
              <option value="5">5 meals</option>
            </select>
            {errors.mealFrequency && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.mealFrequency}</p>}
          </div>
          <div className="mb-5">
            <label htmlFor="cookingTime" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Time Available for Cooking</label>
            <input
              type="number"
              id="cookingTime"
              name="cookingTime"
              placeholder="Minutes per meal"
              value={formData.form_values.cookingTime}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
            {errors.cookingTime && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.cookingTime}</p>}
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
          <h3 className="text-xl font-semibold mb-4 text-white">Grocery & Budget</h3>
          <div className="mb-5">
            <label htmlFor="groceryFrequency" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Grocery Shopping Frequency</label>
            <select
              id="groceryFrequency"
              name="groceryFrequency"
              value={formData.form_values.groceryFrequency}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            >
              <option value="">Select Frequency</option>
              <option value="weekly">Weekly</option>
              <option value="bi-weekly">Bi-Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            {errors.groceryFrequency && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.groceryFrequency}</p>}
          </div>
          <div className="mb-5">
            <label htmlFor="groceryBudget" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Grocery Budget</label>
            <input
              type="number"
              id="groceryBudget"
              name="groceryBudget"
              placeholder="Budget in USD"
              value={formData.form_values.groceryBudget}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
            {errors.groceryBudget && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.groceryBudget}</p>}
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
          <h3 className="text-xl font-semibold mb-4 text-white">Special Requirements</h3>
          <div className="mb-5">
            <label htmlFor="specialRequirements" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Any Special Dietary Requirements?</label>
            <textarea
              id="specialRequirements"
              name="specialRequirements"
              placeholder="e.g., Low carb, High protein"
              value={formData.form_values.specialRequirements}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
            {errors.specialRequirements && <p className="mt-2 text-sm text-red-600 dark:text-red-500">{errors.specialRequirements}</p>}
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
              type="submit"
              className="text-white bg-green-500 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
            >
              Save & Create Meal Plan
            </button>
          </div>
        </div>
      )}
  
    </form>
  </div>
  
  );
};

export default MealPlanForm;
