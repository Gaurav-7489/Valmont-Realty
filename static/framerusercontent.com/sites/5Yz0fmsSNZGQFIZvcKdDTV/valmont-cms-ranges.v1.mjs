const cmsFiles = new Map();

function loadCmsFile(url) {
    let request = cmsFiles.get(url);
    if (!request) {
        // The static host serves complete CMS files. Cache one download per file
        // and slice the requested regions from its bytes.
        request = fetch(url)
            .then((response) => {
                if (response.status !== 200) {
                    throw new Error(`CMS request failed: ${response.status} ${response.statusText}`);
                }
                return response.arrayBuffer();
            })
            .catch((error) => {
                cmsFiles.delete(url);
                throw error;
            });
        cmsFiles.set(url, request);
    }
    return request;
}

export async function readCmsRanges(url, ranges) {
    const bytes = new Uint8Array(await loadCmsFile(String(url)));
    return ranges.map(({ from, to }) => {
        if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 0 || to <= from || to > bytes.length) {
            throw new Error(`Invalid CMS byte range: ${from}-${to} for ${bytes.length} bytes`);
        }
        return bytes.subarray(from, to);
    });
}
