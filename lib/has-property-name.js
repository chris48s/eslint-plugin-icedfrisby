"use strict";

module.exports = function hasPropertyName({ computed, property }, name) {
  return computed
    ? property.type === "Literal" && property.value === name
    : property.type === "Identifier" && property.name === name;
};
