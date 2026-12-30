# 🩺 Oral Cancer Detection

<p align="center">
  <strong>A Deep Learning-Based Image Classification Project</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Flask-000000?style=flat&logo=flask&logoColor=white" />
  <img src="https://img.shields.io/badge/TensorFlow-FF6F00?style=flat&logo=tensorflow&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" />
</p>

## About the Project

Oral Cancer Detection is an academic machine learning project developed to explore the use of deep learning in oral image classification.

The application allows users to upload an oral image through a web interface. The uploaded image is processed by a Python-based backend, which uses a trained MobileNetV2 model to classify it into one of two categories: **Benign** or **Malignant**.

The project brings together machine learning and web development to demonstrate how a trained model can be integrated into a working web application.

## Features

- Image upload through a user-friendly interface.
- Classification into Benign and Malignant categories.
- Deep learning model integration.
- Prediction API built using Flask.
- Responsive frontend developed with Next.js.
- Prediction results displayed through the web interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend and model integration |
| TensorFlow / Keras | Deep learning |
| MobileNetV2 | Image classification model |
| Flask | Backend API |
| Next.js | Frontend development |
| React.js | UI components |
| Tailwind CSS | Styling |
| Axios | API communication |
| Pillow | Image processing |

## Machine Learning Model

The project uses a fine-tuned MobileNetV2 architecture with ImageNet-pretrained weights as its base.

The model was developed for binary image classification.

**Model details:**
- Architecture: MobileNetV2
- Framework: TensorFlow / Keras
- Classification type: Binary
- Output categories: Benign and Malignant
- Saved model: `final_mobilenet_model.keras`

The trained model is included in the repository.

## Project Structure

```text
oral-cancer-detection-ml-main/
│
├── Model Files/
│   ├── Model training and prediction scripts
│   └── Dataset folder (not included in GitHub)
│
├── public/
│
├── src/
│   └── app/
│       └── diagnosis/
│           └── final_mobilenet_model.keras
│
├── prediction.py
├── package.json
├── package-lock.json
└── README.md
```

## Running the Project

### Frontend Setup

1. Clone the repository:

```bash
git clone https://github.com/salonirathore831-hash/Oral-Cancer-Detection.git
```

2. Open the project directory:

```bash
cd Oral-Cancer-Detection/oral-cancer-detection-ml-main
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open in your browser:

```text
http://localhost:3000
```

### Backend Setup

Open a separate terminal in the project directory and run:

```bash
python prediction.py
```

Make sure the required Python libraries are installed and the trained model is available before starting the backend.

## Dataset

The model was trained using oral image data organized into Benign and Malignant categories. Data augmentation was used during model development.

The original dataset is not included in this GitHub repository.

## Future Improvements

- Further evaluate model performance on unseen data.
- Improve prediction reliability.
- Enhance the user interface.
- Add more detailed model evaluation results.

## Disclaimer

This project is developed for academic and educational purposes only. Its predictions are not medical diagnoses and should not be used as a substitute for examination or advice from qualified healthcare professionals.

---

<p align="center">
  Developed as an academic Machine Learning Project | Team G12
</p>