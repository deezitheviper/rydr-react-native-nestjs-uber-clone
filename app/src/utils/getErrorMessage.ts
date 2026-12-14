const getErrorMessage = (error: unknown) => {
  const res = (error as {
    response?: {
      status?: number;
      data?: { message?: string | string[] };
    };
  }).response;

  if (res?.status === 429) return 'Too many attempts. Please wait a moment and try again.';

  const message = res?.data?.message;
  if (Array.isArray(message)) return message.join('\n');

  return message ?? 'Unable to proceed further at the moment.';
};

export default getErrorMessage