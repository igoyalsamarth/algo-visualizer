const sleep = (ms: number = 10) =>
  new Promise((resolve) => setTimeout(resolve, ms));
export default sleep;
