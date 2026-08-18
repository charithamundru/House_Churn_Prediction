"""
Deep Learning (DL) Architectures for Tabular House Price Regression
Defines 6 Deep Learning architectures in TensorFlow/Keras:
1. Deep Artificial Neural Network (Deep ANN / MLP)
2. Tabular Residual Network (ResNet with Dense Skip Blocks)
3. Wide & Deep Neural Network (Linear Memorization + Deep Generalization)
4. Attentive Tabular Network (TabNet inspired Masked Attention)
5. 1D Convolutional Neural Network (1D-CNN Feature Filter Banks)
6. Bidirectional LSTM Recurrent Network (BiLSTM Tabular Sequence Head)
"""

import tensorflow as tf
from tensorflow.keras import layers, models, regularizers


def build_ann_model(input_dim: int, learning_rate: float = 0.001) -> tf.keras.Model:
    """1. Deep Multi-Layer Perceptron (ANN) with Batch Normalization and Dropout."""
    model = models.Sequential([
        layers.Input(shape=(input_dim,), name="input_features"),
        layers.Dense(128, activation="relu", kernel_initializer="he_normal", kernel_regularizer=regularizers.l2(1e-4), name="dense_1"),
        layers.BatchNormalization(name="bn_1"),
        layers.Dropout(0.20, name="drop_1"),
        layers.Dense(64, activation="relu", kernel_initializer="he_normal", kernel_regularizer=regularizers.l2(1e-4), name="dense_2"),
        layers.BatchNormalization(name="bn_2"),
        layers.Dropout(0.15, name="drop_2"),
        layers.Dense(32, activation="relu", name="dense_3"),
        layers.Dense(16, activation="relu", name="dense_4"),
        layers.Dense(1, activation="linear", name="output_price")
    ], name="Deep_ANN_MLP")
    
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=learning_rate),
        loss=tf.keras.losses.Huber(delta=1.0),
        metrics=["mae", "mse"]
    )
    return model


def build_resnet_tabular_model(input_dim: int, learning_rate: float = 0.001) -> tf.keras.Model:
    """2. Tabular ResNet with Dense Residual Blocks & Skip Connections."""
    inputs = layers.Input(shape=(input_dim,), name="resnet_input")
    x = layers.Dense(128, activation="relu", kernel_initializer="he_normal")(inputs)
    x = layers.BatchNormalization()(x)
    
    # Residual Block 1
    res1 = layers.Dense(128, activation="relu")(x)
    res1 = layers.BatchNormalization()(res1)
    res1 = layers.Dropout(0.15)(res1)
    res1 = layers.Dense(128)(res1)
    x = layers.Add()([x, res1])
    x = layers.Activation("relu")(x)
    
    # Bottleneck
    x = layers.Dense(64, activation="relu")(x)
    x = layers.BatchNormalization()(x)
    
    # Residual Block 2
    res2 = layers.Dense(64, activation="relu")(x)
    res2 = layers.BatchNormalization()(res2)
    res2 = layers.Dropout(0.10)(res2)
    res2 = layers.Dense(64)(res2)
    x = layers.Add()([x, res2])
    x = layers.Activation("relu")(x)
    
    x = layers.Dense(32, activation="relu")(x)
    outputs = layers.Dense(1, activation="linear", name="resnet_output")(x)
    
    model = models.Model(inputs=inputs, outputs=outputs, name="Tabular_ResNet")
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=learning_rate),
        loss=tf.keras.losses.Huber(delta=1.0),
        metrics=["mae", "mse"]
    )
    return model


def build_wide_deep_model(input_dim: int, learning_rate: float = 0.001) -> tf.keras.Model:
    """3. Wide & Deep Network combining linear memorization + deep non-linear representations."""
    inputs = layers.Input(shape=(input_dim,), name="wide_deep_input")
    
    # Wide branch (Linear direct connection)
    wide = layers.Dense(1, activation="linear", use_bias=False, name="wide_linear")(inputs)
    
    # Deep branch (Deep MLP representation)
    deep = layers.Dense(128, activation="relu", kernel_initializer="he_normal")(inputs)
    deep = layers.BatchNormalization()(deep)
    deep = layers.Dropout(0.20)(deep)
    deep = layers.Dense(64, activation="relu")(deep)
    deep = layers.BatchNormalization()(deep)
    deep = layers.Dropout(0.15)(deep)
    deep = layers.Dense(32, activation="relu")(deep)
    deep = layers.Dense(16, activation="relu")(deep)
    deep_out = layers.Dense(1, activation="linear", name="deep_dense_out")(deep)
    
    # Merge Wide + Deep outputs
    merged = layers.Add(name="wide_deep_merge")([wide, deep_out])
    
    model = models.Model(inputs=inputs, outputs=merged, name="Wide_and_Deep_Network")
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=learning_rate),
        loss=tf.keras.losses.Huber(delta=1.0),
        metrics=["mae", "mse"]
    )
    return model


def build_tabnet_model(input_dim: int, learning_rate: float = 0.001) -> tf.keras.Model:
    """4. Tabular Attentive Feature Masking Network (TabNet architecture)."""
    inputs = layers.Input(shape=(input_dim,), name="tabnet_input")
    
    # Feature Transformer & Attention Mask Step 1
    att1 = layers.Dense(input_dim, activation="sigmoid", name="attention_mask_1")(inputs)
    masked1 = layers.Multiply()([inputs, att1])
    f1 = layers.Dense(96, activation="relu")(masked1)
    f1 = layers.BatchNormalization()(f1)
    
    # Feature Transformer & Attention Mask Step 2
    att2 = layers.Dense(input_dim, activation="sigmoid", name="attention_mask_2")(f1)
    masked2 = layers.Multiply()([inputs, att2])
    f2 = layers.Dense(96, activation="relu")(masked2)
    f2 = layers.BatchNormalization()(f2)
    
    # Aggregate Decision Steps
    agg = layers.Concatenate()([f1, f2])
    x = layers.Dense(64, activation="relu")(agg)
    x = layers.Dropout(0.15)(x)
    x = layers.Dense(32, activation="relu")(x)
    outputs = layers.Dense(1, activation="linear", name="tabnet_output")(x)
    
    model = models.Model(inputs=inputs, outputs=outputs, name="Attentive_TabNet")
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=learning_rate),
        loss=tf.keras.losses.Huber(delta=1.0),
        metrics=["mae", "mse"]
    )
    return model


def build_cnn1d_model(input_dim: int, learning_rate: float = 0.001) -> tf.keras.Model:
    """5. 1D-Convolutional Neural Network for spatial cross-feature correlation."""
    inputs = layers.Input(shape=(input_dim,), name="cnn1d_input")
    x = layers.Reshape((input_dim, 1))(inputs)
    
    # Conv1D Layer 1
    x = layers.Conv1D(64, kernel_size=3, padding="same", activation="relu")(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling1D(pool_size=2)(x)
    
    # Conv1D Layer 2
    x = layers.Conv1D(32, kernel_size=3, padding="same", activation="relu")(x)
    x = layers.BatchNormalization()(x)
    x = layers.GlobalAveragePooling1D()(x)
    
    # Dense Projection Head
    x = layers.Dense(64, activation="relu")(x)
    x = layers.Dropout(0.15)(x)
    x = layers.Dense(32, activation="relu")(x)
    outputs = layers.Dense(1, activation="linear", name="cnn1d_output")(x)
    
    model = models.Model(inputs=inputs, outputs=outputs, name="1D_CNN_Tabular")
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=learning_rate),
        loss=tf.keras.losses.Huber(delta=1.0),
        metrics=["mae", "mse"]
    )
    return model


def build_bilstm_model(input_dim: int, learning_rate: float = 0.001) -> tf.keras.Model:
    """6. Bidirectional LSTM Recurrent Network for sequential feature interaction modeling."""
    inputs = layers.Input(shape=(input_dim,), name="bilstm_input")
    x = layers.Reshape((input_dim, 1))(inputs)
    
    # BiLSTM Layer
    x = layers.Bidirectional(layers.LSTM(48, return_sequences=False))(x)
    x = layers.BatchNormalization()(x)
    x = layers.Dropout(0.20)(x)
    
    # Dense Output Head
    x = layers.Dense(64, activation="relu")(x)
    x = layers.Dense(32, activation="relu")(x)
    outputs = layers.Dense(1, activation="linear", name="bilstm_output")(x)
    
    model = models.Model(inputs=inputs, outputs=outputs, name="BiLSTM_Recurrent_Tabular")
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=learning_rate),
        loss=tf.keras.losses.Huber(delta=1.0),
        metrics=["mae", "mse"]
    )
    return model
