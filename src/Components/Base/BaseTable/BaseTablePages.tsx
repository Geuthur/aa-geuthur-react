// Third Party
import type { RowData, Table as TanStackTable } from "@tanstack/react-table";
import { Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";

// AA Geuthur React
import type { BaseTableFeatures } from "@/Components/Base/BaseTable/tableFeatures";
import { exportToCSV } from "@/Components/Base/BaseTable/tableHelper";
import { I18N_NAMESPACE } from "@/i18n";
import { renderTooltip } from "@/Utils/bootsTrap";
import { formatDate } from "@/Utils/format";

export interface TablePagesProps<TData extends RowData> {
  table: TanStackTable<BaseTableFeatures, TData>;
  isFetching?: boolean;
  fileName?: string;
  showPageNumber?: boolean;
  showExport?: boolean;
}

const BasePages = <TData extends RowData,>({
  table,
  isFetching = false,
  fileName,
  showPageNumber = false,
  showExport = true,
}: TablePagesProps<TData>) => {
  const { t } = useTranslation(I18N_NAMESPACE);
  const pageCount = Math.max(1, table.getPageCount());

  const loadedText = t("Data Loaded: {{date}}", { date: formatDate(new Date().toISOString()) });

  return (
    <div className="d-flex align-items-center gap-3">
      <span className="d-inline-flex align-items-center gap-2">
        {showPageNumber && (
          <span>
            {t("Page {{page}} of {{total}}", {
              page: table.atoms.pagination.get().pageIndex + 1,
              total: pageCount,
            })}
          </span>
        )}
        {isFetching ? (
          renderTooltip(
            t("Refreshing Data"),
            <i className="fas fa-sync fa-spin" role="img" aria-label={t("Refreshing Data")}></i>
          )
        ) : (
          renderTooltip(
            loadedText,
            <i className="far fa-check-circle" role="img" aria-label={loadedText}></i>
          )
        )}
      </span>
      {showExport && (
        <Button
          size="sm"
          variant="primary"
          onClick={() => exportToCSV(table, fileName ?? "ExportedData.csv")}
        >
          {t("Export Table to CSV")}
        </Button>
      )}
    </div>
  );
};

export default BasePages;
