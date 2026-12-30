import { useEffect, useState } from "react";

type UseFetchDataReturn<DataT> = {
  data?: DataT;
  isLoading: boolean;
  error: unknown;
};

export function useAppQuery<DataT>(
  fetchData: () => Promise<DataT>,
  dependencies: React.DependencyList = []
): UseFetchDataReturn<DataT> {

  const [data, setData] = useState<DataT>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<null | unknown>(null);

  async function _fetchData() {
    try {
      setIsLoading(true);
      const _data = await fetchData();
      setError(error);
      setData(_data)
    }
    catch (e) {
      setError(e)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    _fetchData();
  }, dependencies)

  return { data, isLoading, error }

}