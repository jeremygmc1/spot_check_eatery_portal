import { spotCheckerAxiosWrapper } from "./_axios";

async function getPersonalizedList(eid) {
  const { spotCheckerGet } = spotCheckerAxiosWrapper();

  const targetUrl = `/get-check-check-list/${eid}`;
  const response = await spotCheckerGet(targetUrl);
  return response?.data;
}

export { getPersonalizedList };
