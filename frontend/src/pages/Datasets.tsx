import { useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Upload, Folder, FilePlus, CloudUpload, Download } from 'lucide-react';
import datasets from '@/data/datasetsManifest';

const Datasets = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files;
    if (f && f.length) {
      setFiles((prev) => [...prev, ...Array.from(f)]);
    }
  };

  const handleUploadClick = (datasetId: string) => {
    setSelected(datasetId);
    fileInputRef.current?.click();
  };

  const handleClear = () => {
    setFiles([]);
  };

  const handleSubmit = () => {
    // Placeholder: in the future call API to upload files for `selected` dataset
    if (!selected) return;
    // For now just simulate
    alert(`Uploading ${files.length} file(s) to ${selected} (demo)`);
    setFiles([]);
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-sky-gradient text-white mx-auto mb-4">
            <Folder className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-bold">Datasets</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
            Upload or preview the three datasets used by the research: Dataset1, Dataset2 and Dataset3.
            For demos we accept image files or compressed archives (zip).
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {datasets.map((ds) => (
            <Card key={ds.id} className="shadow-research">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <Folder className="h-5 w-5" />
                    <span>{ds.title}</span>
                  </span>
                  <Badge className="text-sm">Local</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{ds.description}</p>

                <div className="mb-4">
                  <div className="text-sm text-muted-foreground mb-2">Classes</div>
                  <div className="flex flex-wrap gap-2">
                    {ds.classes.slice(0, 8).map((c) => (
                      <Badge key={c} className="text-xs">{c}</Badge>
                    ))}
                    {ds.classes.length > 8 && (
                      <Badge className="text-xs">+{ds.classes.length - 8} more</Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.zip,.tar,.gz"
                    onChange={onFileChange}
                    className="hidden"
                  />

                  <Button size="sm" onClick={() => handleUploadClick(ds.id)}>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Files
                  </Button>

                  <a href={`/compressed/${encodeURIComponent(ds.compressedFileName)}`} target="_blank" rel="noreferrer">
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download Zip
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-10">
          <Card className="shadow-research">
            <CardHeader>
              <CardTitle>Pending Upload</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">Target Dataset</div>
                    <div className="font-medium">{selected ?? 'None selected'}</div>
                  </div>
                  <div className="text-sm text-muted-foreground">Files: {files.length}</div>
                </div>

                {files.length > 0 && (
                  <div className="space-y-2 max-h-48 overflow-auto border rounded p-2">
                    {files.map((f, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <CloudUpload className="h-4 w-4" />
                          <div className="text-sm">{f.name}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">{Math.round(f.size / 1024)} KB</div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center space-x-2 justify-end">
                  <Button variant="ghost" size="sm" onClick={handleClear}>Clear</Button>
                  <Button size="sm" onClick={handleSubmit} disabled={!selected || files.length === 0}>
                    Upload to Dataset
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Datasets;
