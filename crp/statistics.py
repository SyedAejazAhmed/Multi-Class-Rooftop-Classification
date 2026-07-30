# import torch
# import numpy as np
# import gc
# import os
# from pathlib import Path
# from typing import List, Tuple
# from tqdm import tqdm

# class Statistics:

#     def __init__(self, mode="relevance", max_target="sum", abs_norm=False, path=None):

#         self.d_c_sorted, self.rel_c_sorted, self.rf_c_sorted = {}, {}, {}
#         self.SAMPLE_SIZE = 40

#         # generate path string for filenames
#         if abs_norm:
#             norm_str = "normed"
#         else:
#             norm_str = "unnormed"

#         if mode == "relevance":
#             self.sub_folder = Path(f"RelStats_{max_target}_{norm_str}/")
#         elif mode == "activation":
#             self.sub_folder = Path(f"ActStats_{max_target}_{norm_str}/")
#         else:
#             raise ValueError("<mode> must be 'relevance' or 'activation'.")

#         self.PATH = Path(path) / self.sub_folder if path else self.sub_folder

#         self.PATH.mkdir(parents=True, exist_ok=True)
#         # TODO: what happens if rf_c_sorted is empty? In sort and save method
#         # TODO: activation in save path instead of relevance!

#     def analyze_layer(self, d_c_sorted, rel_c_sorted, rf_c_sorted, t_c_sorted, layer_name):
        
#         t_unique = torch.unique(t_c_sorted)

#         for t in t_unique:

#             # gather d_c, rel_c and rf_c for each target separately 
#             t_indices = t_c_sorted.t() == t
            
#             # - each column of t_c_sorted contains the same number of same value targets
#             # - C-style arrays start indexing row-wise
#             # - we transpose, so that reshaping the flattened array, that results of [t_indices] operation,
#             #   maintains the order of elements
#             n_concepts = t_c_sorted.shape[1]

#             d_c_t = d_c_sorted.t()[t_indices].view(n_concepts, -1).t()
#             rel_c_t = rel_c_sorted.t()[t_indices].view(n_concepts, -1).t()
#             rf_c_t = rf_c_sorted.t()[t_indices].view(n_concepts, -1).t()

#             self.concatenate_with_results(layer_name, t.item(), d_c_t, rel_c_t, rf_c_t)
#             self.sort_result_array(layer_name, t.item())

#     def delete_result_arrays(self):

#         self.d_c_sorted, self.rel_c_sorted, self.rf_c_sorted = {}, {}, {}
#         gc.collect()

#     def concatenate_with_results(self, layer_name, target, d_c_sorted, rel_c_sorted, rf_c_sorted):

#         if target not in self.d_c_sorted:
#             self.d_c_sorted[target] = {}
#             self.rel_c_sorted[target] = {}
#             self.rf_c_sorted[target] = {}

#         if layer_name not in self.d_c_sorted[target]:
#             self.d_c_sorted[target][layer_name] = d_c_sorted
#             self.rel_c_sorted[target][layer_name] = rel_c_sorted
#             self.rf_c_sorted[target][layer_name] = rf_c_sorted

#         else:
#             self.d_c_sorted[target][layer_name] = torch.cat([d_c_sorted, self.d_c_sorted[target][layer_name]])
#             self.rel_c_sorted[target][layer_name] = torch.cat([rel_c_sorted, self.rel_c_sorted[target][layer_name]])
#             self.rf_c_sorted[target][layer_name] = torch.cat([rf_c_sorted, self.rf_c_sorted[target][layer_name]])

#     def sort_result_array(self, layer_name, target):

#         d_c_args = torch.argsort(self.rel_c_sorted[target][layer_name], dim=0, descending=True)
#         d_c_args = d_c_args[:self.SAMPLE_SIZE, :]

#         self.rel_c_sorted[target][layer_name] = torch.gather(self.rel_c_sorted[target][layer_name], 0, d_c_args)
#         self.rf_c_sorted[target][layer_name] = torch.gather(self.rf_c_sorted[target][layer_name], 0, d_c_args)
#         self.d_c_sorted[target][layer_name] = torch.gather(self.d_c_sorted[target][layer_name], 0, d_c_args)

#     def _save_results(self, d_index: Tuple[int, int] = None):

#         saved_files = []

#         for target in self.d_c_sorted:

#             for layer_name in self.d_c_sorted[target]:

#                 if d_index:
#                     filename = f"{target}_{d_index[0]}_{d_index[1]}_"
#                 else:
#                     filename = f"{target}_"

#                 p_path = self.PATH / Path(layer_name)
#                 p_path.mkdir(parents=True, exist_ok=True)
               
#                 np.save(p_path / Path(filename + "data.npy"), self.d_c_sorted[target][layer_name].cpu().numpy())
#                 np.save(p_path / Path(filename + "rf.npy"), self.rf_c_sorted[target][layer_name].cpu().numpy())
#                 np.save(p_path / Path(filename + "rel.npy"), self.rel_c_sorted[target][layer_name].cpu().numpy())

#                 saved_files.append(str(p_path / Path(filename)))

#         if d_index is None:
#             # if final collection, then save targets
#             np.save(self.PATH  / Path("targets.npy"), np.array(list(self.d_c_sorted.keys())))
        
#         self.delete_result_arrays()

#         return saved_files

#     def collect_results(self, path_list: List[str], d_index: Tuple[int, int] = None):

#         self.delete_result_arrays()

#         pbar = tqdm(total=len(path_list), dynamic_ncols=True)

#         for path in path_list:

#             l_name, filename = path.split("/")[-2:]
#             target = filename.split("_")[0]

#             d_c_sorted = np.load(path + "data.npy")
#             rf_c_sorted = np.load(path + "rf.npy")
#             rel_c_sorted = np.load(path + "rel.npy")

#             d_c_sorted, rf_c_sorted, rel_c_sorted = map(torch.from_numpy, [d_c_sorted, rf_c_sorted, rel_c_sorted])

#             self.concatenate_with_results(l_name, target, d_c_sorted, rel_c_sorted, rf_c_sorted)
#             self.sort_result_array(l_name, target)

#             pbar.update(1)

#         for path in path_list:
#             for suffix in ["data.npy", "rf.npy", "rel.npy"]:
#                 os.remove(path + suffix)

#         pbar.close()

#         return self._save_results(d_index)

import os
import torch
import numpy as np
from pathlib import Path
from tqdm import tqdm
from typing import Dict, List, Tuple, Optional, Union
import gc

class Statistics:
    def __init__(self, mode="relevance", max_target="sum", abs_norm=False, path=None):
        self.d_c_sorted = {}
        self.rel_c_sorted = {}
        self.rf_c_sorted = {}
        self.SAMPLE_SIZE = 40

        # Setup paths
        norm_str = "normed" if abs_norm else "unnormed"
        if mode == "relevance":
            folder_name = f"RelStats_{max_target}_{norm_str}"
        elif mode == "activation":
            folder_name = f"ActStats_{max_target}_{norm_str}"
        else:
            raise ValueError("<mode> must be 'relevance' or 'activation'.")
            
        # Create proper path structure
        if path:
            self.PATH = Path(path) / folder_name
        else:
            self.PATH = Path(folder_name)
            
        # Ensure directory exists
        self.PATH.mkdir(parents=True, exist_ok=True)

    def delete_result_arrays(self) -> None:
        """Clear stored results and free memory."""
        self.d_c_sorted = {}
        self.rel_c_sorted = {}
        self.rf_c_sorted = {}
        gc.collect()

    def analyze_layer(
        self,
        d_c_sorted: torch.Tensor,
        rel_c_sorted: torch.Tensor,
        rf_c_sorted: torch.Tensor,
        t_c_sorted: torch.Tensor,
        layer_name: str
    ) -> None:
        """Analyze layer results."""
        t_unique = torch.unique(t_c_sorted)
        
        for t in t_unique:
            # Get indices for current target
            t_indices = t_c_sorted.t() == t
            n_concepts = t_c_sorted.shape[1]
            
            # Extract relevant data
            d_c_t = d_c_sorted.t()[t_indices].view(n_concepts, -1).t()
            rel_c_t = rel_c_sorted.t()[t_indices].view(n_concepts, -1).t()
            rf_c_t = rf_c_sorted.t()[t_indices].view(n_concepts, -1).t()
            
            # Process results
            self.concatenate_with_results(layer_name, t.item(), d_c_t, rel_c_t, rf_c_t)
            self.sort_result_array(layer_name, t.item())

    def concatenate_with_results(
        self,
        layer_name: str,
        target: int,
        d_c_sorted: torch.Tensor,
        rel_c_sorted: torch.Tensor,
        rf_c_sorted: torch.Tensor
    ) -> None:
        """Concatenate new results with existing ones."""
        if target not in self.d_c_sorted:
            self.d_c_sorted[target] = {}
            self.rel_c_sorted[target] = {}
            self.rf_c_sorted[target] = {}
            
        if layer_name not in self.d_c_sorted[target]:
            self.d_c_sorted[target][layer_name] = d_c_sorted
            self.rel_c_sorted[target][layer_name] = rel_c_sorted
            self.rf_c_sorted[target][layer_name] = rf_c_sorted
        else:
            self.d_c_sorted[target][layer_name] = torch.cat(
                [d_c_sorted, self.d_c_sorted[target][layer_name]]
            )
            self.rel_c_sorted[target][layer_name] = torch.cat(
                [rel_c_sorted, self.rel_c_sorted[target][layer_name]]
            )
            self.rf_c_sorted[target][layer_name] = torch.cat(
                [rf_c_sorted, self.rf_c_sorted[target][layer_name]]
            )

    def sort_result_array(self, layer_name: str, target: int) -> None:
        """Sort results by relevance values."""
        if target in self.rel_c_sorted and layer_name in self.rel_c_sorted[target]:
            d_c_args = torch.argsort(
                self.rel_c_sorted[target][layer_name],
                dim=0,
                descending=True
            )
            d_c_args = d_c_args[:self.SAMPLE_SIZE, :]
            
            self.rel_c_sorted[target][layer_name] = torch.gather(
                self.rel_c_sorted[target][layer_name], 0, d_c_args
            )
            self.rf_c_sorted[target][layer_name] = torch.gather(
                self.rf_c_sorted[target][layer_name], 0, d_c_args
            )
            self.d_c_sorted[target][layer_name] = torch.gather(
                self.d_c_sorted[target][layer_name], 0, d_c_args
            )

    def _save_results(self, d_index: Optional[Tuple[int, int]] = None) -> List[str]:
        """Save results to disk."""
        saved_files = []
        
        for target in self.d_c_sorted:
            for layer_name in self.d_c_sorted[target]:
                try:
                    # Create filename
                    if d_index:
                        filename = f"{target}_{d_index[0]}_{d_index[1]}_"
                    else:
                        filename = f"{target}_"
                    
                    # Create layer directory
                    layer_dir = self.PATH / layer_name
                    layer_dir.mkdir(parents=True, exist_ok=True)
                    
                    # Save arrays
                    base_path = layer_dir / filename
                    np.save(str(base_path) + "data.npy", self.d_c_sorted[target][layer_name].cpu().numpy())
                    np.save(str(base_path) + "rf.npy", self.rf_c_sorted[target][layer_name].cpu().numpy())
                    np.save(str(base_path) + "rel.npy", self.rel_c_sorted[target][layer_name].cpu().numpy())
                    
                    saved_files.append(str(base_path))
                    
                except Exception as e:
                    print(f"Error saving results for {layer_name}, target {target}: {e}")
                    print(f"Attempted path: {base_path}")
                    continue
                    
        # Save targets file
        if self.d_c_sorted and d_index is None:
            try:
                np.save(self.PATH / "targets.npy", np.array(list(self.d_c_sorted.keys())))
            except Exception as e:
                print(f"Error saving targets file: {e}")
                
        self.delete_result_arrays()
        return saved_files

    def collect_results(self, path_list: List[str], d_index: Optional[Tuple[int, int]] = None) -> List[str]:
        """Collect and process results from saved files."""
        self.delete_result_arrays()
        
        if not path_list:
            return []
            
        pbar = tqdm(total=len(path_list), dynamic_ncols=True)
        
        for path_str in path_list:
            try:
                # Convert to Path object
                path = Path(path_str)
                
                # Extract layer name and target info
                layer_name = path.parent.name
                target = path.stem.split('_')[0]
                
                print(f"Processing: layer={layer_name}, target={target}, path={path_str}")
                
                # Load arrays
                d_c_sorted = np.load(str(path) + "data.npy")
                rf_c_sorted = np.load(str(path) + "rf.npy")
                rel_c_sorted = np.load(str(path) + "rel.npy")
                
                # Convert to tensors
                d_c_sorted = torch.from_numpy(d_c_sorted)
                rf_c_sorted = torch.from_numpy(rf_c_sorted)
                rel_c_sorted = torch.from_numpy(rel_c_sorted)
                
                # Process results
                self.concatenate_with_results(
                    layer_name,
                    int(target),
                    d_c_sorted,
                    rel_c_sorted,
                    rf_c_sorted
                )
                self.sort_result_array(layer_name, int(target))
                
            except Exception as e:
                print(f"Error processing {path_str}: {e}")
                print(f"Path components: {list(Path(path_str).parts)}")
                continue
                
            pbar.update(1)
            
        # Cleanup files
        for path_str in path_list:
            try:
                for suffix in ["data.npy", "rf.npy", "rel.npy"]:
                    file_path = Path(str(path_str) + suffix)
                    if file_path.exists():
                        os.remove(file_path)
            except Exception as e:
                print(f"Error cleaning up {path_str}: {e}")
                
        pbar.close()
        
        return self._save_results(d_index)