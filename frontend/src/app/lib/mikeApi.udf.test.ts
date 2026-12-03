import { afterEach, describe, expect, it, vi } from "vitest";

// mikeTR: UYAP .udf uploads are converted to .docx before the upload session
// sees them. The core uploader and the converter are stubbed so this suite
// checks only which files reach the session and in what form.
const core = vi.hoisted(() => vi.fn(async (_args: { files: { file: File }[] }) => []));
const convertUdfFileToDocx = vi.hoisted(() => vi.fn());

vi.mock("@/shared/api/uploadSessionClient", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/shared/api/uploadSessionClient")>()),
    uploadFilesWithSessionCore: core,
}));
vi.mock("@/shared/lib/udf", () => ({
    isUdfFile: (file: { name: string }) => /\.udf$/i.test(file.name),
    convertUdfFileToDocx,
}));

import { uploadLibraryDocuments } from "./mikeApi";

const filesSentToCore = () =>
    core.mock.calls.at(-1)![0].files.map(
        (input) => input.file.name,
    );

afterEach(() => vi.clearAllMocks());

describe("UDF upload conversion", () => {
    it("passes uploads without .udf files through untouched", async () => {
        await uploadLibraryDocuments("files", [{ file: new File(["x"], "a.docx") }]);
        expect(convertUdfFileToDocx).not.toHaveBeenCalled();
        expect(filesSentToCore()).toEqual(["a.docx"]);
    });

    it("converts .udf files and keeps the others as they are", async () => {
        convertUdfFileToDocx.mockImplementation(
            async (file: File) => new File(["d"], file.name.replace(/\.udf$/i, ".docx")),
        );
        await uploadLibraryDocuments("templates", [
            { file: new File(["u"], "dilekce.UDF") },
            { file: new File(["p"], "ek.pdf") },
        ]);
        expect(filesSentToCore()).toEqual(["dilekce.docx", "ek.pdf"]);
    });

    it("uploads a .udf file unchanged when it cannot be converted", async () => {
        convertUdfFileToDocx.mockRejectedValue(new Error("bozuk"));
        await uploadLibraryDocuments("files", [{ file: new File(["u"], "bozuk.udf") }]);
        expect(filesSentToCore()).toEqual(["bozuk.udf"]);
    });
});
