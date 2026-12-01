import { getRequestConfig } from "next-intl/server";

// サイトの実コンテンツは日本語固定。言語切り替え機能は使用していないため、
// cookie/ヘッダーを読まず固定ロケールを返すことで全ページの静的生成を可能にする。
export default getRequestConfig(async () => {
  const locale = "en";

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
