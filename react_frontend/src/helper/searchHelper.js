function binarySearch(searchValue, searchField, targetList) {
  let left = 0;
  let right = targetList.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (targetList[mid][searchField] === searchValue) {
      return targetList[mid]; // License found, return its index
    } else if (targetList[mid][searchField] < searchValue) {
      left = mid + 1; // License is in the right half
    } else {
      right = mid - 1; // License is in the left half
    }
  }

  return undefined; // License not found
}

function normalSearch(searchValue, searchField, targetList) {
  const searchResult = targetList.find(
    (element) => element[searchField] === searchValue
  );
  return searchResult;
}

export { binarySearch, normalSearch };
