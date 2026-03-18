const pdfParse = require('pdf-parse');
const fs = require('fs');
const path = require('path');

/**
 * Extract text from a PDF file
 * @param {string} filePath - Path to the PDF file
 * @returns {Promise<string>} Extracted text
 */
const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text.trim();
  } catch (err) {
    console.error('PDF parsing error:', err.message);
    throw new Error('Failed to parse PDF. Please ensure the file is a valid PDF.');
  }
};

/**
 * Clean and normalize extracted resume text
 * @param {string} text - Raw extracted text
 * @returns {string} Cleaned text
 */
const cleanResumeText = (text) => {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
};

/**
 * Delete a file from the filesystem
 * @param {string} filePath - Path to the file
 */
const deleteFile = (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    console.error('File deletion error:', err.message);
  }
};

/**
 * Extract and clean text from uploaded resume
 * @param {Object} file - Multer file object
 * @returns {Promise<string>} Cleaned resume text
 */
const processResumeFile = async (file) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (ext === '.pdf') {
    const rawText = await extractTextFromPDF(file.path);
    return cleanResumeText(rawText);
  }

  // For DOCX files (basic support - return filename info if no mammoth)
  try {
    const mammoth = require('mammoth');
    const result = await mammoth.extractRawText({ path: file.path });
    return cleanResumeText(result.value);
  } catch {
    return `[DOCX file: ${file.originalname}] - Install mammoth for DOCX text extraction`;
  }
};

module.exports = { extractTextFromPDF, cleanResumeText, deleteFile, processResumeFile };
