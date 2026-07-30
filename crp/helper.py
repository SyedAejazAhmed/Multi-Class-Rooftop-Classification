import torch
import numpy as np
from typing import List, Union, Tuple
import os
from pathlib import Path


def get_layer_names(model: torch.nn.Module, types: List):
    """
    Retrieves the layer names of all layers that belong to a torch.nn.Module type defined 
    in 'types'.

    Parameters
    ----------
    model: torch.nn.Module
    types: list of torch.nn.Module
        Layer types i.e. torch.nn.Conv2D

    Returns
    -------
    layer_names: list of strings


    """

    layer_names = []

    for name, layer in model.named_modules():
        for layer_definition in types:
            if isinstance(layer, layer_definition) or issubclass(layer.__class__, layer_definition):
                if name not in layer_names:
                    layer_names.append(name)

    return layer_names


def abs_norm(rel: torch.Tensor, stabilize=1e-10):
    """

    Parameter:
        rel: 1-D array
    """

    abs_sum = torch.sum(torch.abs(rel))

    return rel / (abs_sum + stabilize)

def max_norm(rel, stabilize=1e-10):
    
    return rel / (rel.max() + stabilize)


def get_output_shapes(model, single_sample: torch.tensor, record_layers: List[str]):
    """
    calculates the output shape of each layer using a forward pass.


    """

    output_shapes = {}

    def generate_hook(name):

        def shape_hook(module, input, output):
            output_shapes[name] = output.shape[1:]

        return shape_hook

    hooks = []
    for name, layer in model.named_modules():
        if name in record_layers:
            shape_hook = generate_hook(name)
            hooks.append(layer.register_forward_hook(shape_hook))

    _ = model(single_sample)

    [h.remove() for h in hooks]

    return output_shapes


def load_maximization(path_folder, layer_name):

    filename = f"{layer_name}_"

    d_c_sorted = np.load(Path(path_folder) / Path(filename + "data.npy"), mmap_mode="r")
    rel_c_sorted = np.load(Path(path_folder) / Path(filename + "rel.npy"), mmap_mode="r")
    rf_c_sorted = np.load(Path(path_folder) / Path(filename + "rf.npy"), mmap_mode="r")

    return d_c_sorted, rel_c_sorted, rf_c_sorted

# def load_stat_targets(path_folder):

#     targets = np.load(Path(path_folder) / Path("targets.npy")).astype(np.int)

#     return targets

def load_stat_targets(path_folder: Union[str, Path]) -> np.ndarray:
    """
    Load target indices from statistics results.
    
    Args:
        path_folder: Directory containing targets.npy file
        
    Returns:
        Array of target indices
    """
    try:
        path = Path(path_folder)
        # Load and ensure it's an array
        targets = np.load(path / "targets.npy")
        # Convert to int64 and ensure it's an array even if single value
        return np.atleast_1d(targets.astype(np.int64))
    except Exception as e:
        print(f"Error loading targets from {path_folder}: {e}")
        print(f"Attempted path: {path / 'targets.npy'}")
        raise


# def load_statistics(path_folder, layer_name, target):

#     filename = f"{target}_"

#     d_c_sorted = np.load(Path(path_folder) / Path(layer_name) / Path(filename + "data.npy"), mmap_mode="r")
#     rel_c_sorted = np.load(Path(path_folder) / Path(layer_name) / Path(filename + "rel.npy"), mmap_mode="r")
#     rf_c_sorted = np.load(Path(path_folder) / Path(layer_name) / Path(filename + "rf.npy"), mmap_mode="r")

#     return d_c_sorted, rel_c_sorted, rf_c_sorted

def load_statistics(path_folder: Union[str, Path], layer_name: str, target: int) -> Tuple[np.ndarray, np.ndarray, np.ndarray]:
    """
    Load statistics data for a specific layer and target.
    
    Args:
        path_folder: Base statistics directory
        layer_name: Name of the layer
        target: Target index
        
    Returns:
        Tuple of (data_sorted, rel_sorted, rf_sorted) arrays
    """
    try:
        path = Path(path_folder) / layer_name
        
        # Debug info
        print(f"Loading statistics from {path}")
        print(f"Target: {target}")
        
        # Load files
        data_file = path / f"{target}_data.npy"
        rel_file = path / f"{target}_rel.npy"
        rf_file = path / f"{target}_rf.npy"
        
        if not all(f.exists() for f in [data_file, rel_file, rf_file]):
            raise FileNotFoundError(f"Missing statistics files for target {target} in {path}")
            
        data_sorted = np.load(data_file)
        rel_sorted = np.load(rel_file)
        rf_sorted = np.load(rf_file)
        
        print(f"Loaded shapes - Data: {data_sorted.shape}, Rel: {rel_sorted.shape}, RF: {rf_sorted.shape}")
        
        return data_sorted, rel_sorted, rf_sorted
        
    except Exception as e:
        print(f"Error loading statistics for target {target}: {e}")
        print(f"Path: {path}")
        raise

def load_receptive_field(path_folder, layer_name):

    filename = f"{layer_name}.npy"

    rf_array = np.load(Path(path_folder) / Path(filename), mmap_mode="r")

    return rf_array


def find_files(path=None):
    """
    Parameters:
        path: path analysis results

    """
    if path is None:
        path = os.getcwd()

    folders = os.listdir(path)

    r_max, a_max, r_stats, a_stats, rf = [], [], [], [], []
    for name in folders:
        found_path = str(Path(path) / Path(name))
        if "RelMax" in name:
            r_max.append(found_path)
        elif "ActMax" in name:
            a_max.append(found_path)
        elif "RelStats" in name:
            r_stats.append(found_path)
        elif "ActStats" in name:
            a_stats.append(found_path)
        elif "ReField" in name:
            rf.append(found_path)

    return r_max, a_max, r_stats, a_stats, rf
