
export const mockAPI = {
  /**
   * Simulate contact form submission
   * @param {Object} data - Form data
   * @returns {Promise<Object>} Mock response
   */
  sendContactMessage: async (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Message sent successfully!',
          data: {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString(),
            ...data
          }
        });
      }, 1500);
    });
  }
};

export default mockAPI;
